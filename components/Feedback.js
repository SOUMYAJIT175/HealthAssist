import React, { useState } from "react";

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="page">
      <h2>Feedback Page</h2>
      {!submitted ? (
        <>
          <textarea
            placeholder="Write your feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <button onClick={handleSubmit}>Submit</button>
        </>
      ) : (
        <p>✅ Thank you for your feedback!</p>
      )}
    </div>
  );
}

export default Feedback;
