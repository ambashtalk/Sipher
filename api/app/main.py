from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.cipher import router as cipher_router
from app.config import settings

app = FastAPI(title="Sipher API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["POST"],
    allow_headers=["*"],
)

app.include_router(cipher_router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
