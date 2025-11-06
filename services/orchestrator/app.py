from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
import os

# Minimal placeholder "agent" with a stub retriever and faux citations.
# Replace with LangGraph nodes and Bedrock calls as you build.

load_dotenv()
app = FastAPI(title="OddParrot Agentic RAG Orchestrator")

class ChatRequest(BaseModel):
    user_id: str
    question: str

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/chat")
def chat(req: ChatRequest):
    # TODO: call planner -> retriever -> compressor -> llm -> citations
    answer = f"Stub answer to: {req.question}"
    sources = [{"title": "Demo Doc", "url": "https://oddparrot.com", "score": 0.9}]
    return {"answer": answer, "sources": sources}
