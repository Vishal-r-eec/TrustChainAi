from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.kyc import router as kyc_router
from routes.face_verification import router as face_router
from routes.liveness import router as liveness_router
from routes.device import router as device_router
from routes.behavior import router as behavior_router
from routes.trust_score import router as trust_router

app = FastAPI(
    title="TrustChain AI API",
    description="Privacy-Preserving Continuous Identity Trust Engine",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(kyc_router)
app.include_router(face_router)
app.include_router(liveness_router)
app.include_router(device_router)
app.include_router(behavior_router)
app.include_router(trust_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to TrustChain AI API",
        "status": "Running Successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }