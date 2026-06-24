from fastapi import APIRouter

router = APIRouter(
    prefix="/device",
    tags=["Device Trust"]
)


@router.post("/analyze")
async def analyze_device(data: dict):

    browser = data.get("browser", "Unknown")
    os_name = data.get("os", "Unknown")
    platform = data.get("platform", "Unknown")
    language = data.get("language", "Unknown")

    risk = "LOW"

    suspicious_browsers = ["Unknown", ""]

    if browser in suspicious_browsers:
        risk = "HIGH"

    return {
        "browser": browser,
        "os": os_name,
        "platform": platform,
        "language": language,
        "device_risk": risk
    }