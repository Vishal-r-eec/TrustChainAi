import { useState } from "react";
import axios from "axios";

function KYCSection() {

  const [documentFile, setDocumentFile] = useState(null);
  const [ocrText, setOcrText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {

    if (!documentFile) {
      alert("Please select a document");
      return;
    }

    const formData = new FormData();
    formData.append("file", documentFile);

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/kyc/upload-document",
        formData
      );

      setOcrText(`
Document Type: ${response.data.document_type}

Aadhaar Number: ${response.data.aadhaar_number}

Date of Birth: ${response.data.dob}

------------------------------------

Raw OCR Text:

${response.data.raw_text}
      `);

    } catch (error) {

      console.log(error);
      alert("OCR Upload Failed");
    }

    setLoading(false);
  };

  return (

    <div className="card">

      <h2>Smart KYC Verification</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setDocumentFile(e.target.files[0])
        }
      />

      <br /><br />

      <button onClick={handleUpload}>
        {loading ? "Processing..." : "Upload & Extract"}
      </button>

      <br /><br />

      <textarea
        rows="12"
        value={ocrText}
        readOnly
      />

    </div>
  );
}

export default KYCSection;