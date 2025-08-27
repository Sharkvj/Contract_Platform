import React, { useState, useEffect } from "react";
import API, { setToken } from "../api/contractApi";
import ContractCard from "../components/ContractCard";

export default function FreelancerDashboard() {
  const [contracts, setContracts] = useState([]);

  const fetchContracts = async () => {
    try {
      const { data } = await API.get("/contracts/my");
      setContracts(data);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot fetch");
    }
  };

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) setToken(t);
    fetchContracts();
  }, []);

  return (
    <div>
      <h3 className="mb-3">Freelancer Dashboard</h3>
      {contracts.length === 0 && <div className="alert alert-info">No contracts assigned</div>}
      {contracts.map(c => <ContractCard key={c.id} c={c} refresh={fetchContracts} />)}
    </div>
  );
}
