"use client";

import { useState, useEffect } from "react";

export default function JobForm({ onSave, editData, cancelEdit }) {
  let [company, setCompany] = useState("");
  let [role, setRole] = useState("");
  let [status, setStatus] = useState("Applied");

  useEffect(() => {
    if (editData) {
      setCompany(editData.company);
      setRole(editData.role);
      setStatus(editData.status);
    }
  }, [editData]);

  function handleSubmit() {
    if (company === "" || role === "") {
      return;
    }

    onSave({ company, role, status });
    setCompany("");
    setRole("");
    setStatus("Applied");
  }

  return (
    <>
      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>

      <button onClick={handleSubmit}>
        {editData ? "Update Application" : "Add Application"}
      </button>

      {editData && (
        <button className="cancel-btn" onClick={cancelEdit}>
          Cancel Edit
        </button>
      )}
    </>
  );
}
