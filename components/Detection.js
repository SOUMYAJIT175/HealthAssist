import React, { useState } from "react";

function Detection() {
  const [symptom, setSymptom] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = () => {
    if (symptom.toLowerCase().includes("cough")) {
      setResult("⚠️ Possible airborne disease risk. Visit a doctor!");
    } else {
      setResult("✅ No major risk detected.");
    }
  };

  return (
    <div className="page">
      <h2>Instant Disease Detection</h2>
      <input
        type="text"
        placeholder="Enter your symptom..."
        value={symptom}
        onChange={(e) => setSymptom(e.target.value)}
      />
      <button onClick={handleCheck}>Check</button>
      <p>{result}</p>
    </div>
  );
}

export default Detection;
