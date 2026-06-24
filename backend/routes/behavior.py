from fastapi import APIRouter

router = APIRouter(
    prefix="/behavior",
    tags=["Behavior Analytics"]
)

@router.post("/analyze")
async def analyze_behavior(data: dict):

    typing_speed = data.get("typing_speed", 0)

    # Updated thresholds

    if typing_speed < 15:
        risk = "HIGH"

    elif typing_speed < 25:
        risk = "MEDIUM"

    else:
        risk = "LOW"

    return {
        "typing_speed": typing_speed,
        "risk_level": risk
    }