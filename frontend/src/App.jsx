import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import ClientCreate from "./pages/ClientCreate";
import FreelancerDashboard from "./pages/FreelancerDashboard.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3 shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Contract Platform</Link>
          <div>
            <Link className="btn btn-outline-primary me-2" to="/">Login</Link>
            <Link className="btn btn-outline-success me-2" to="/client">Client</Link>
            <Link className="btn btn-outline-info" to="/freelancer">Freelancer</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/client" element={<ClientCreate />} />
          <Route path="/freelancer" element={<FreelancerDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
