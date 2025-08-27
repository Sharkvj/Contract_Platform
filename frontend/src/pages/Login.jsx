import React, { useState } from "react";
import API, { setToken } from "../api/contractApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
  e.preventDefault();
  try {
    const { data } = await API.post("/auth/login", { email, password });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    
    alert("Logged in as " + data.user.role);

    // Clear fields
    setEmail("");
    setPassword("");

    // Refresh the page
    window.location.reload();

  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card p-4 shadow-lg w-100" style={{ maxWidth: 400 }}>
        <h3 className="text-center mb-3">Login</h3>
        
        <form onSubmit={submit}>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Email"
              value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Password"
              value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
}
