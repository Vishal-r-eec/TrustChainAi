from fastapi import APIRouter, UploadFile, File
from deepface import DeepFace
import os
import shutil

router = APIRouter(prefix="/face", tags=["Face Verification"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/verify")
async def verify_face(
    id_image: UploadFile = File(...),
    selfie_image: UploadFile = File(...)
):

    id_path = os.path.join(UPLOAD_DIR, "id_" + id_image.filename)
    selfie_path = os.path.join(UPLOAD_DIR, "selfie_" + selfie_image.filename)

    with open(id_path, "wb") as buffer:
        shutil.copyfileobj(id_image.file, buffer)

    with open(selfie_path, "wb") as buffer:
        shutil.copyfileobj(selfie_image.file, buffer)

    try:
        result = DeepFace.verify(
            img1_path=id_path,
            img2_path=selfie_path,
            enforce_detection=False
        )

        return {
            "verified": result["verified"],
            "distance": round(result["distance"], 3)
        }

    except Exception as e:
        return {"error": str(e)}