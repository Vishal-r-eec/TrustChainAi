from fastapi import APIRouter, UploadFile, File
import cv2
import numpy as np

router = APIRouter(
    prefix="/liveness",
    tags=["Liveness Detection"]
)

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades +
    "haarcascade_frontalface_default.xml"
)


@router.post("/check")
async def check_liveness(file: UploadFile = File(...)):

    try:

        image_bytes = await file.read()

        np_array = np.frombuffer(
            image_bytes,
            np.uint8
        )

        image = cv2.imdecode(
            np_array,
            cv2.IMREAD_COLOR
        )

        image = cv2.resize(
            image,
            None,
            fx=1.5,
            fy=1.5
        )

        gray = cv2.cvtColor(
            image,
            cv2.COLOR_BGR2GRAY
        )

        gray = cv2.equalizeHist(gray)

        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.05,
            minNeighbors=3,
            minSize=(50, 50)
        )

        print("Faces detected:", len(faces))

        if len(faces) > 0:

            return {
                "status": "LIVE PERSON ✅",
                "face_detected": True
            }

        return {
            "status": "NO FACE DETECTED ❌",
            "face_detected": False
        }

    except Exception as e:

        return {
            "status": "ERROR",
            "error": str(e)
        }