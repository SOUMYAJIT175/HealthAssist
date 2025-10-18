import React from "react";

function HospitalPopup() {
  const openMaps = () => {
    window.open("https://www.google.com/maps/search/hospitals+near+me", "_blank");
  };

  return (
    <div className="page">
      <h2>Nearest Hospitals</h2>
      <button onClick={openMaps}>📍 Find Hospitals Near Me</button>
    </div>
  );
}

export default HospitalPopup;
