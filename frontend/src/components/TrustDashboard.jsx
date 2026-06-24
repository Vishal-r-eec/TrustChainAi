import { useState } from "react";
import axios from "axios";

function TrustDashboard() {

  const [trustResult, setTrustResult] = useState(null);

  const calculateTrust = async () => {

    try {

      // You can change these values to test different scenarios

      const payload = {
        face_verified: true,
        liveness_passed: true,
        device_risk: "LOW",
        behavior_risk: "MEDIUM"
      };

      const response = await axios.post(
        "http://127.0.0.1:8000/trust/calculate",
        payload
      );

      setTrustResult(response.data);

    } catch (error) {

      console.log(error);
      alert("Trust Calculation Failed");
    }
  };

  return (

    <div className="card">

      <h2>Identity Trust Dashboard</h2>

      <button onClick={calculateTrust}>
        Calculate Trust Score
      </button>

      <br /><br />

      {trustResult && (

        <div>

          <h1>
            Trust Score:
            {" "}
            {trustResult.trust_score}/100
          </h1>

          <h2>
            Risk Level:
            {" "}
            {trustResult.risk_level}
          </h2>

          <hr />

          <h3>Decision Explanation</h3>

          {trustResult.reasons.map((reason, index) => (

            <p key={index}>
              {reason}
            </p>

          ))}

        </div>

      )}

    </div>

  );
}

export default TrustDashboard;