import { useState } from "react";
import axios from "axios";

function DeviceTrustSection() {

  const [deviceInfo, setDeviceInfo] = useState(null);

  const analyzeDevice = async () => {

    const payload = {
      browser: navigator.userAgent,
      os: navigator.platform,
      platform: navigator.platform,
      language: navigator.language
    };

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/device/analyze",
        payload
      );

      setDeviceInfo(response.data);

    } catch (error) {

      console.log(error);
      alert("Device Analysis Failed");
    }
  };

  return (

    <div className="card">

      <h2>Device Trust Analysis</h2>

      <button onClick={analyzeDevice}>
        Analyze Device
      </button>

      <br /><br />

      {deviceInfo && (

        <div>

          <h3>Browser</h3>
          <p>{deviceInfo.browser}</p>

          <h3>Operating System</h3>
          <p>{deviceInfo.os}</p>

          <h3>Platform</h3>
          <p>{deviceInfo.platform}</p>

          <h3>Language</h3>
          <p>{deviceInfo.language}</p>

          <h3>
            Device Risk: {deviceInfo.device_risk}
          </h3>

        </div>

      )}

    </div>

  );
}

export default DeviceTrustSection;