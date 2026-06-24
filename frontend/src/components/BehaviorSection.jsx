import { useState } from "react";
import axios from "axios";

function BehaviorSection() {

  const [text, setText] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [result, setResult] = useState(null);

  const handleFocus = () => {
    setStartTime(Date.now());
  };

  const analyzeBehavior = async () => {

    if (!startTime || text.length === 0) {
      alert("Please type something");
      return;
    }

    const endTime = Date.now();

    const seconds = (endTime - startTime) / 1000;

    const words = text.trim().split(" ").length;

    const wpm = Math.round((words / seconds) * 60);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/behavior/analyze",
        {
          typing_speed: wpm
        }
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="card">

      <h2>Behavioral Biometrics</h2>

      <textarea
        rows="6"
        placeholder="Type here to analyze behavior..."
        value={text}
        onFocus={handleFocus}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={analyzeBehavior}>
        Analyze Behavior
      </button>

      <br /><br />

      {result && (

        <div>

          <h3>
            Typing Speed:
            {result.typing_speed} WPM
          </h3>

          <h3>
            Risk Level:
            {result.risk_level}
          </h3>

        </div>

      )}

    </div>

  );
}

export default BehaviorSection;