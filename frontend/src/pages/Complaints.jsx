import { useEffect, useState } from "react";
import ComplaintList from "../components/ComplaintList";

import { getComplaints, deleteComplaint } from "../services/complaint.service";

const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

export default function Complaints({ refreshKey, onView }) {
  const [items, setItems] = useState([]);

  const [filters, setFilters] = useState({
    rollNumber: "",
    category: "",
    status: "",
  });

  const [error, setError] = useState("");

  async function load() {
    try {
      const data = await getComplaints(filters);
      setItems(data);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, [refreshKey, filters.rollNumber, filters.category, filters.status]);

  async function remove(id) {
    if (!window.confirm("Delete this complaint?")) {
      return;
    }

    try {
      await deleteComplaint(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <section>
      <p className="eyebrow">RECORDS</p>

      <h1>All Complaints</h1>

      <p className="muted">Search, filter, view and manage submissions.</p>

      <div className="filters">
        <input
          placeholder="Search by roll number"
          value={filters.rollNumber}
          onChange={(e) =>
            setFilters({
              ...filters,
              rollNumber: e.target.value,
            })
          }
        />

        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({
              ...filters,
              category: e.target.value,
            })
          }
        >
          <option value="">All categories</option>

          {categories.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({
              ...filters,
              status: e.target.value,
            })
          }
        >
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {error && <p className="message">{error}</p>}

      <ComplaintList complaints={items} onView={onView} onDelete={remove} />
    </section>
  );
}
