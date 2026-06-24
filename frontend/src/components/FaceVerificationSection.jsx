import { useState } from "react";
import axios from "axios";

function FaceVerificationSection() {

  const [idImage, setIdImage] = useState(null);
  const [selfieImage, setSelfieImage] = useState(null);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verifyFace = async () => {

    if (!idImage || !selfieImage) {
      alert("Upload both images");
      return;
    }

    const formData = new FormData();

    formData.append("id_image", idImage);
    formData.append("selfie_image", selfieImage);

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/face/verify",
        formData
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);
      alert("Verification Failed");
    }

    setLoading(false);
  };

  return (

    <div className="card">

      <h2>Face Verification</h2>

      <p>ID Face Image</p>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setIdImage(e.target.files[0])
        }
      />

      <br /><br />

      <p>Selfie Image</p>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setSelfieImage(e.target.files[0])
        }
      />

      <br /><br />

      <button onClick={verifyFace}>
        {loading ? "Verifying..." : "Verify Face"}
      </button>

      <br /><br />

      {result && (

        <div>

          <h3>
            Status:
            {result.verified
              ? " VERIFIED ✅"
              : " NOT VERIFIED ❌"}
          </h3>

          <h3>
            Distance Score:
            {result.distance}
          </h3>

        </div>

      )}

    </div>

  );
}

export default FaceVerificationSection;