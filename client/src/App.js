import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegistrationForm from "./pages/RegistrationForm";
import Success from "./pages/Success";
import Registrations from "./pages/Registrations";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/success" element={<Success />} />
        <Route path="/registrations" element={<Registrations />} />
      </Routes>
    </Router>
  );
}

export default App;
