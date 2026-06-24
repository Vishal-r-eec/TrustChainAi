from fastapi import APIRouter, UploadFile, File
import shutil
import os
import pytesseract
from PIL import Image
import re

router = APIRouter(prefix="/kyc", tags=["KYC"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


def extract_aadhaar_number(text):
    pattern = r"\b\d{4}\s\d{4}\s\d{4}\b"
    match = re.search(pattern, text)

    if match:
        return match.group()

    return "Not Found"


def extract_dob(text):
    pattern = r"\b\d{2}/\d{2}/\d{4}\b"
    match = re.search(pattern, text)

    if match:
        return match.group()

    return "Not Found"


@router.post("/upload-document")
async def upload_document(file: UploadFile = File(...)):

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    image = Image.open(file_path)

    extracted_text = pytesseract.image_to_string(image)

    aadhaar = extract_aadhaar_number(extracted_text)
    dob = extract_dob(extracted_text)

    return {
        "filename": file.filename,
        "document_type": "Aadhaar/PAN",
        "aadhaar_number": aadhaar,
        "dob": dob,
        "raw_text": extracted_text
    }