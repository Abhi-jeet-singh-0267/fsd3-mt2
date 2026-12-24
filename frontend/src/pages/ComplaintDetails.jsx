import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { getComplaintById } from "../services/complaint.service";

export default function ComplaintDetails({ id, onBack, onUpdated }) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    getComplaint(id)
      .then(setItem)
      .catch((e) => setError(e.message));
  }, [id]);
  async function changeStatus(status) {
    try {
      const updated = await updateComplaint(id, { status });
      setItem(updated);
      onUpdated?.();
    } catch (e) {
      setError(e.message);
    }
  }
  if (error)
    return (
      <section>
        <p className="message">{error}</p>
        <button onClick={onBack}>Back</button>
      </section>
    );
  if (!item) return <p>Loading complaint...</p>;
  return (
    <section>
      <button className="back" onClick={onBack}>
        ← Back to complaints
      </button>
      <p className="eyebrow">COMPLAINT DETAILS</p>
      <h1>{item.category} issue</h1>
      <div className="detail-card">
        <div className="detail-top">
          <StatusBadge status={item.status} />
          <span className="muted">ID: {item._id}</span>
        </div>
        {Object.entries({
          "Student Name": item.studentName,
          "Roll Number": item.rollNumber,
          Email: item.email,
          Category: item.category,
          Location: item.location,
          Description: item.description,
        }).map(([k, v]) => (
          <div className="detail-row" key={k}>
            <strong>{k}</strong>
            <span>{v}</span>
          </div>
        ))}
        <div className="detail-row">
          <strong>Update Status</strong>
          <select
            value={item.status}
            onChange={(e) => changeStatus(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>
    </section>
  );
}
