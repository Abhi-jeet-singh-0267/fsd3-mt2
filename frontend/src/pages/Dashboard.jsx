import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

export default function Dashboard({ refreshKey }) {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch((e) => {
        setError(e.message);
      });
  }, [refreshKey]);

  const cards = [
    ["Total Complaints", stats.total],
    ["Pending", stats.pending],
    ["In Progress", stats.inProgress],
    ["Resolved", stats.resolved],
  ];

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="muted">Track campus facility complaints.</p>
        </div>
      </div>

      {error && <p className="message">{error}</p>}

      <div className="stats">
        {cards.map(([label, value]) => (
          <div className="stat-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
  