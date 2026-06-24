from fastapi import APIRouter

router = APIRouter(
    prefix="/trust",
    tags=["Trust Score"]
)

@router.post("/calculate")
async def calculate_trust(data: dict):

    score = 100
    reasons = []

    # Face Verification
    if not data.get("face_verified"):
        score -= 30
        reasons.append("❌ Face verification failed")
    else:
        reasons.append("✅ Face verified")

    # Liveness
    if not data.get("liveness_passed"):
        score -= 25
        reasons.append("❌ Liveness failed")
    else:
        reasons.append("✅ Liveness passed")

    # Device Trust
    device_risk = data.get("device_risk", "LOW")

    if device_risk == "MEDIUM":
        score -= 10
        reasons.append("⚠ Medium-risk device")

    elif device_risk == "HIGH":
        score -= 20
        reasons.append("❌ High-risk device")

    else:
        reasons.append("✅ Trusted device")

    # Behavior Analytics
    behavior_risk = data.get("behavior_risk", "LOW")

    if behavior_risk == "MEDIUM":
        score -= 10
        reasons.append("⚠ Unusual typing behavior")

    elif behavior_risk == "HIGH":
        score -= 20
        reasons.append("❌ Suspicious behavior")

    else:
        reasons.append("✅ Normal behavior")

    # Final Risk Level
    if score >= 80:
        risk = "LOW"

    elif score >= 50:
        risk = "MEDIUM"

    else:
        risk = "HIGH"

    return {
        "trust_score": score,
        "risk_level": risk,
        "reasons": reasons
    }