import React from "react";
import API from "../api/contractApi";

export default function ContractCard({ c, refresh }) {
  const sign = async () => {
    try {
      await API.post(`/contracts/${c.id}/sign`);
      alert("Signed!");
      refresh();
    } catch (err) {
      alert(err.response?.data?.message || "Sign failed");
    }
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h5 className="card-title">Contract #{c.contract_code}</h5>
        <p><b>Client:</b> {c.client_name}</p>
        <p><b>Payment:</b> {c.payment_terms}</p>
        <p><b>Timeline:</b> {c.delivery_timeline}</p>
        <p><b>Revision:</b> {c.revision_policy}</p>
        <p><b>Status:</b> 
          <span className={`badge ms-2 ${c.status === "Signed" ? "bg-success" : "bg-warning"}`}>
            {c.status}
          </span>
        </p>
        {c.status !== "Signed" && (
          <button className="btn btn-primary" onClick={sign}>Sign Contract</button>
        )}
        {c.status === "Signed" && (
          <div className="text-success fw-bold">Signed at: {c.signed_at}</div>
        )}
      </div>
    </div>
  );
}
