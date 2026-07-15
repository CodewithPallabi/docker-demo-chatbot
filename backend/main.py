from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import get_ai_response

# Initialize FastAPI
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

# POST endpoint at /chat
@app.post("/chat")
def chat(request: ChatRequest):
    try:
        # Send the user message to Gemini API
        reply = get_ai_response(request.message)
        return {"reply": reply}
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
        
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected internal server error: {str(e)}")
