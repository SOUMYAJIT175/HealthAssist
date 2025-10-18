import React, { useState, useEffect } from "react";

function Login() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addPoints = (points, badge) => {
    const rewards = JSON.parse(localStorage.getItem("ha_rewards")) || { points: 0, badges: [] };
    rewards.points += points;
    if (badge && !rewards.badges.includes(badge)) {
      rewards.badges.push(badge);
    }
    localStorage.setItem("ha_rewards", JSON.stringify(rewards));
  };

  const handleLogin = () => {
    if (otp === "1234") {
      setIsLoggedIn(true);
      localStorage.setItem("user", JSON.stringify({ name, phone }));
      addPoints(25, 'First Login'); // Award points for first login
    } else {
      alert("Enter correct OTP (Hint: 1234)");
    }
  };

  return (
    <div className="page">
      <h2>Login Page</h2>
      {!isLoggedIn ? (
        <div>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Enter Phone No."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter OTP (1234)"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <p>✅ Welcome {name}, you are logged in!</p>
      )}
    </div>
  );
}

export default Login;
