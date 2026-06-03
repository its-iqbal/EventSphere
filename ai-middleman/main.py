from fastapi import FastAPI
from pydantic import BaseModel
import ollama

# Initialize the FastAPI application
app = FastAPI()

# Define the structure of the data we expect to receive
class ChatRequest(BaseModel):
    prompt: str

# Create the endpoint that will handle the chat
@app.post("/api/chat")
async def chat_with_llama(request: ChatRequest):
    # Pass the prompt to your local Llama 3 model
    response = ollama.chat(model='llama3:8b', messages=[
        {
            'role': 'user',
            'content': request.prompt
        }
    ])
    
    # Return the AI's response
    return {"reply": response['message']['content']}