import React, { useState, useEffect } from "react";
import API, { setToken } from "../api/contractApi";

export default function ClientCreate() {
  const [form, setForm] = useState({
    freelancer_id: "",
    payment_terms: "",
    delivery_timeline: "",
    revision_policy: ""
  });

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) setToken(t);
  }, []);

  const submit = async (e) => {
  e.preventDefault();

  // Validation check
  if (!form.freelancer_id || !form.payment_terms || !form.delivery_timeline || !form.revision_policy) {
    alert(" Please fill all required fields");
    return;
  }

  try {
    const { data } = await API.post("/contracts/create", form);
    alert(" Created: " + data.contract_code);
    setForm({ freelancer_id: "", payment_terms: "", delivery_timeline: "", revision_policy: "" });
  } catch (err) {
    alert(err.response?.data?.message || " Create failed");
  }
};

  return (
    <div className="card p-4 shadow-lg">
      <h3 className="mb-4">Client — Create Contract</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Freelancer ID:</label>
          <input className="form-control" value={form.freelancer_id}
            onChange={e => setForm({ ...form, freelancer_id: e.target.value })} />
        </div>
        <div className="mb-3">
          <label>Payment Terms:</label>
          <select className="form-select" value={form.payment_terms}
            onChange={e => setForm({ ...form, payment_terms: e.target.value })}>
            <option value="">--select--</option>
            <option>One-time</option>
            <option>Monthly</option>
            <option>Milestone-based</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Delivery Timeline:</label>
          <select className="form-select" value={form.delivery_timeline}
            onChange={e => setForm({ ...form, delivery_timeline: e.target.value })}>
            <option value="">--select--</option>
            <option>1 Week</option>
            <option>1 Month</option>
            <option>3 Months</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Revision Policy:</label>
          <select className="form-select" value={form.revision_policy}
            onChange={e => setForm({ ...form, revision_policy: e.target.value })}>
            <option value="">--select--</option>
            <option>1 Revision</option>
            <option>2 Revisions</option>
            <option>Unlimited</option>
          </select>
        </div>
        <button className="btn btn-success w-100">Create Contract</button>
      </form>
    </div>
  );
}
