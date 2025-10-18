import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import DiseaseInfo from "./components/DiseaseInfo";
import Detection from "./components/Detection";
import HospitalPopup from "./components/HospitalPopup";
import Feedback from "./components/Feedback";
import Rewards from "./components/Rewards";
import ChatBot from "./components/ChatBot";

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <Link to="/">Login</Link>
        <Link to="/disease-info">Disease Info</Link>
        <Link to="/detection">Detection</Link>
        <Link to="/hospital">Hospital</Link>
        <Link to="/feedback">Feedback</Link>
        <Link to="/rewards">Rewards</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/disease-info" element={<DiseaseInfo />} />
        <Route path="/detection" element={<Detection />} />
        <Route path="/hospital" element={<HospitalPopup />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/rewards" element={<Rewards />} />
      </Routes>

      <ChatBot />
    </div>
  );
}

export default App;
