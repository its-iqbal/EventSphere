from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import traceback

# Initialize the FastAPI application
app = FastAPI(title="EventSphere AI Engine")

# Allow requests from the Node.js backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL     = "llama3:8b"

class ChatRequest(BaseModel):
    prompt: str

# Health check
@app.get("/health")
async def health():
    try:
        async with httpx.AsyncClient(timeout=5) as client:
            r = await client.get(f"{OLLAMA_URL}/api/tags")
            models = [m["name"] for m in r.json().get("models", [])]
            return {"status": "ok", "ollama": "running", "models": models}
    except Exception as e:
        return {"status": "degraded", "ollama": "unreachable", "error": str(e)}

# Main chat endpoint — calls Ollama REST API directly (no library)
@app.post("/api/chat")
async def chat_with_llama(request: ChatRequest):
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(
                f"{OLLAMA_URL}/api/chat",
                json={
                    "model": MODEL,
                    "messages": [{"role": "user", "content": request.prompt}],
                    "stream": False
                }
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"Ollama returned {response.status_code}: {response.text[:200]}"
            )

        data = response.json()
        reply = data.get("message", {}).get("content", "")
        if not reply:
            raise HTTPException(status_code=502, detail="Empty reply from Ollama model.")

        return {"reply": reply}

    except httpx.ConnectError:
        raise HTTPException(
            status_code=503,
            detail="Cannot reach Ollama at 127.0.0.1:11434. Open the Ollama app from your system tray or Start Menu."
        )
    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="Ollama took too long to respond. The model may still be loading — try again in a moment."
        )
    except HTTPException:
        raise
    except Exception as e:
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Internal error: {str(e)}")