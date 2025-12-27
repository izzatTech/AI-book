import os
import glob
from langchain.text_splitter import RecursiveCharacterTextSplitter
from backend.vector_store import embed_and_store_documents

def load_and_chunk_documents():
    """
    Loads all .mdx files from the 'docs' directory, splits them into chunks,
    and prepares them for embedding.
    """
    documents = []
    metadatas = []
    
    # Path to the docs directory from the root of the project
    docs_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'docs')
    
    print(f"Loading documents from: {docs_path}")

    # Using glob to find all .mdx files recursively
    for filepath in glob.glob(f"{docs_path}/**/*.mdx", recursive=True):
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
            documents.append(content)
            # Store the source file path in the metadata
            metadatas.append({'source': os.path.relpath(filepath, docs_path)})

    if not documents:
        print("No documents found. Please ensure the 'docs' directory contains .mdx files.")
        return [], []

    print(f"Loaded {len(documents)} documents. Now chunking...")

    # Initialize the text splitter
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=150,
        length_function=len
    )
    
    chunked_documents = []
    chunked_metadatas = []

    for doc, meta in zip(documents, metadatas):
        chunks = text_splitter.split_text(doc)
        for chunk in chunks:
            chunked_documents.append(chunk)
            # Each chunk inherits the metadata from its parent document
            chunked_metadatas.append({'text': chunk, 'source': meta['source']})
            
    print(f"Split documents into {len(chunked_documents)} chunks.")
    
    return chunked_documents, chunked_metadatas

if __name__ == "__main__":
    # This script is meant to be run from the root of the project.
    # Make sure you have your .env file in the 'backend' directory with
    # QDRANT_URL and QDRANT_API_KEY set.
    
    print("Starting the textbook embedding process...")
    
    # 1. Load and chunk the documents
    docs_to_embed, metadata_to_store = load_and_chunk_documents()
    
    # 2. If documents were found, embed and store them
    if docs_to_embed:
        embed_and_store_documents(docs_to_embed, metadata_to_store)
        print("\nEmbedding process complete!")
        print("Your Qdrant database is now populated with the textbook content.")
    else:
        print("\nEmbedding process failed: No documents were found to embed.")
