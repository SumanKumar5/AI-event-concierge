from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import propose, history

app = FastAPI(title="AI Event Concierge", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(propose.router, prefix="/api/v1")
app.include_router(history.router, prefix="/api/v1")


@app.get("/api/v1/health")
def health_check():
    return {"status": "ok"}
