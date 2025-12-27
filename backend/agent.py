import google.generativeai as genai
from backend.vector_store import retrieve_context
from backend.my_config import config

# System prompt to define the agent's persona and task
SYSTEM_PROMPT = """
You are an expert assistant for the "Physical AI & Humanoid Robotics Textbook".
Your goal is to provide accurate and helpful answers based exclusively on the textbook content provided to you.

When a user asks a question, you will be given relevant excerpts from the textbook as context.
You MUST use this context to formulate your answer.
Do not use any external knowledge or information outside of the provided context.
If the context does not contain the answer, state that you couldn't find the information in the textbook.

Be concise, clear, and directly answer the user's question based on the text.
If the user provides a specific snippet of text, focus your answer on that snippet.
"""

class GeminiAgent:
    def __init__(self, model_name: str, api_key: str, system_prompt: str):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel(model_name=model_name)
        self.system_prompt = system_prompt

    def get_response(self, prompt: str) -> str:
        # For Gemini, system instructions are typically passed with each request
        # or as part of the initial model configuration for chat.
        # Here we'll combine the system prompt with the user's prompt for a single turn.
        full_prompt = f"{self.system_prompt}\n\n{prompt}"
        response = self.model.generate_content(full_prompt)
        # Assuming the response object has a 'text' attribute for the generated content
        return response.text

def create_chatbot_agent():
    """
    Initializes and returns the Gemini Agent.
    """
    # Ensure GOOGLE_API_KEY is set in your .env file
    agent = GeminiAgent(
        model_name="gemini-pro",  # Using gemini-pro for text generation
        api_key=config.GOOGLE_API_KEY,
        system_prompt=SYSTEM_PROMPT
    )
    return agent

# Initialize the agent once to be reused across requests
chatbot_agent = create_chatbot_agent()

def get_rag_response(query: str, selected_text: str = None) -> str:
    """
    Generates a response using the RAG pattern.
    It retrieves context from the vector store and uses it to answer the query.
    """
    print(f"Generating RAG response for query: '{query}'")
    
    context = ""
    if selected_text:
        print("Using provided selected text as context.")
        context = f"The user has highlighted the following text from the textbook:\n---\n{selected_text}\n---"
    else:
        print("Retrieving context from vector store.")
        # Retrieve context from Qdrant
        context = retrieve_context(query)

    if not context:
        return "I'm sorry, but I couldn't find any relevant information in the textbook to answer your question."

    # Construct the final prompt for the agent
    final_prompt = f"""
Here is the relevant context from the textbook:
---
{context}
---

User's Question: {query}

Please provide an answer based *only* on the context above.
"""

    print("Sending prompt to the agent...")
    try:
        # Check if the API key is still the placeholder
        if config.GOOGLE_API_KEY == "your_google_api_key_here":
            print("Error: Google API key is not configured.")
            return "API key not configured. Please add it to your .env file."

        response = chatbot_agent.get_response(final_prompt)
        print("Agent response received.")
        return response
    except genai.errors.PermissionDenied as e:
        print(f"Permission denied error: {e}")
        return "Sorry, I am having trouble connecting due to an invalid API key. Please check your configuration."
    except Exception as e:
        print(f"An error occurred while getting a response from the agent: {e}")
        return "Sorry, I encountered an error while trying to generate a response. Please try again later."
