from qdrant_client import QdrantClient, models
from sentence_transformers import SentenceTransformer
from backend.my_config import config

# Initialize models
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
collection_name = "textbook_collection"

# Initialize Qdrant client
# Ensure QDRANT_URL and QDRANT_API_KEY are set in your .env file
qdrant_client = QdrantClient(
    url=config.QDRANT_URL, 
    api_key=config.QDRANT_API_KEY,
)

def get_or_create_collection():
    """
    Checks if the Qdrant collection exists. If not, it creates it.
    """
    try:
        qdrant_client.get_collection(collection_name=collection_name)
        print(f"Collection '{collection_name}' already exists.")
    except Exception:
        print(f"Collection '{collection_name}' not found. Creating new collection...")
        qdrant_client.recreate_collection(
            collection_name=collection_name,
            vectors_config=models.VectorParams(
                size=embedding_model.get_sentence_embedding_dimension(),
                distance=models.Distance.COSINE,
            ),
        )
        print(f"Collection '{collection_name}' created successfully.")

def embed_and_store_documents(documents: list[str], metadatas: list[dict]):
    """
    Embeds a list of documents and stores them in the Qdrant collection.
    """
    print(f"Embedding and storing {len(documents)} documents...")
    get_or_create_collection()
    
    embeddings = embedding_model.encode(documents, show_progress_bar=True)
    
    qdrant_client.upsert(
        collection_name=collection_name,
        points=models.Batch(
            ids=None,  # Let Qdrant assign IDs
            vectors=embeddings.tolist(),
            payloads=metadatas,
        ),
        wait=True,
    )
    print("Documents have been embedded and stored successfully.")

def retrieve_context(query: str, top_k: int = 5) -> str:
    """
    Retrieves the most relevant document chunks for a given query.
    """
    print(f"Retrieving context for query: '{query}'")
    query_embedding = embedding_model.encode(query)
    
    search_result = qdrant_client.search(
        collection_name=collection_name,
        query_vector=query_embedding,
        limit=top_k,
        with_payload=True,
    )
    
    context = ""
    for result in search_result:
        # Each result payload is expected to contain the text chunk
        if 'text' in result.payload:
            context += result.payload['text'] + "\n\n"
            
    print("Context retrieved successfully.")
    return context.strip()

if __name__ == "__main__":
    # Example usage:
    # This part is for testing and will not run during normal API operation.
    
    # 1. Ensure the collection exists
    get_or_create_collection()
    
    # 2. Example documents to store
    docs = [
        "Robotics is the future of automation.",
        "Physical AI involves creating intelligent agents that can interact with the physical world.",
        "ROS 2 is a key framework for robotics development.",
    ]
    meta = [{'text': doc} for doc in docs]
    
    # 3. Embed and store
    embed_and_store_documents(docs, meta)
    
    # 4. Retrieve context for a query
    test_query = "What is robotics?"
    retrieved_context = retrieve_context(test_query)
    print("\n--- Test Query ---")
    print(f"Query: {test_query}")
    print(f"Retrieved Context:\n{retrieved_context}")
