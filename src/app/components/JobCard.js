"use client";

export default function JobCard({ data, onDelete, onEdit }) {
  return (
    <div className="card">
      <h3>{data.company}</h3>
      <p>Role: {data.role}</p>

      <div className="status-row">
        <span className={`badge ${data.status.toLowerCase()}`}>
          {data.status}
        </span>
      </div>

      <div className="action-row">
        <button className="edit-btn" onClick={() => onEdit(data)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => onDelete(data.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
