from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from backend.agent import get_rag_response
from backend.my_config import config

# Initialize the FastAPI app
app = FastAPI(
    title="AI Textbook Chatbot API",
    description="An API for the Physical AI & Humanoid Robotics Textbook chatbot.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Define the request body model for the /chat endpoint
class ChatRequest(BaseModel):
    query: str
    selected_text: Optional[str] = None

# Define the response body model
class ChatResponse(BaseModel):
    answer: str

@app.get("/", tags=["Root"])
def read_root():
    """
    A simple root endpoint to confirm the API is running.
    """
    return {"message": "Welcome to the AI Textbook Chatbot API!"}

@app.post("/chat", response_model=ChatResponse, tags=["Chat"])
async def chat_with_agent(request: ChatRequest):
    """
    Handles a chat request by invoking the RAG agent.
    - **query**: The user's question.
    - **selected_text**: Optional text highlighted by the user in the textbook.
    """
    print(f"Received chat request with query: '{request.query}'")
    answer = get_rag_response(request.query, request.selected_text)
    return {"answer": answer}

# To run this application:
# 1. Make sure you are in the 'backend' directory.
# 2. Make sure your virtual environment is activated.
# 3. Run the command: uvicorn main:app --reload
