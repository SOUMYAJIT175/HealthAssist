import React, { useState, useEffect } from "react";

function Rewards() {
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const rewards = JSON.parse(localStorage.getItem("ha_rewards")) || { points: 0, badges: [] };
    setPoints(rewards.points);
    setBadges(rewards.badges);
  }, []);

  return (
    <div className="page">
      <h2>Rewards</h2>
      <p>🎉 You have {points} health points!</p>
      <p>🏆 Badge: {badges.length > 0 ? badges.join(", ") : "No badges yet"}</p>
    </div>
  );
}

export default Rewards;
