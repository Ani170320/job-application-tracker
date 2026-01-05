"use client";

import { useState, useEffect } from "react";
import JobForm from "./components/JobForm";
import JobCard from "./components/JobCard";

export default function Home() {
  let [applications, setApplications] = useState([]);
  let [editData, setEditData] = useState(null);

  useEffect(() => {
    let saved = localStorage.getItem("applications");
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  function saveApplication(data) {
    if (editData === null) {
      setApplications([...applications, { ...data, id: Date.now() }]);
    } else {
      let updated = applications.map((item) =>
        item.id === editData.id ? { ...item, ...data } : item
      );
      setApplications(updated);
      setEditData(null);
    }
  }

  function deleteApplication(id) {
    setApplications(applications.filter((item) => item.id !== id));
  }

  function editApplication(item) {
    setEditData(item);
  }

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <JobForm
        onSave={saveApplication}
        editData={editData}
        cancelEdit={() => setEditData(null)}
      />

      {applications.length === 0 && (
        <p className="empty-text">No applications added yet</p>
      )}

      {applications.map((item) => (
        <JobCard
          key={item.id}
          data={item}
          onDelete={deleteApplication}
          onEdit={editApplication}
        />
      ))}
    </div>
  );
}
