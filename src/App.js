import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Weatherapp from "./Components/Weatherapp";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/weather" element={<Weatherapp />} />
    </Routes>
  );
}

export default App;
