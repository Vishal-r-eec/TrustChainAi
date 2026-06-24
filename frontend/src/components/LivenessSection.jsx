import { useRef, useState } from "react";
import Webcam from "react-webcam";
import axios from "axios";

function LivenessSection() {

  const webcamRef = useRef(null);

  const [result, setResult] = useState("");

  const checkLiveness = async () => {

    const imageSrc =
      webcamRef.current.getScreenshot();

    if (!imageSrc) {
      alert("Cannot capture image");
      return;
    }

    const blob =
      await fetch(imageSrc)
        .then(res => res.blob());

    const formData = new FormData();

    formData.append(
      "file",
      blob,
      "webcam.jpg"
    );

    try {

      const response =
        await axios.post(
          "http://127.0.0.1:8000/liveness/check",
          formData
        );

      setResult(response.data.status);

    } catch (error) {

      console.log(error);
      alert("Liveness Check Failed");
    }
  };

  return (

    <div className="card">

      <h2>Liveness Detection</h2>

      <Webcam
        ref={webcamRef}
        width={400}
        audio={false}
        screenshotFormat="image/jpeg"
      />

      <br /><br />

      <button onClick={checkLiveness}>
        Check Liveness
      </button>

      <br /><br />

      <h3>{result}</h3>

    </div>
  );
}

export default LivenessSection;