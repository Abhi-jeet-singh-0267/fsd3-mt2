import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const refresh = () => setRefreshKey(x => x + 1);
  function view(id) { setSelectedId(id); setPage("details"); }
  function navigate(next) { setSelectedId(null); setPage(next); }
  return <div className="app-shell">
    <Navbar page={page === "details" ? "complaints" : page} setPage={navigate} />
    <main className="container">
      {page === "dashboard" && <Dashboard refreshKey={refreshKey} />}
      {page === "submit" && <SubmitComplaint onCreated={() => { refresh(); navigate("complaints"); }} />}
      {page === "complaints" && <Complaints refreshKey={refreshKey} onView={view} />}
      {page === "details" && selectedId && <ComplaintDetails id={selectedId} onBack={() => navigate("complaints")} onUpdated={refresh} />}
    </main>
    <footer>Campus Facility Complaint Management System · Name: Abhijeet Singh · Roll No: 0267</footer>
  </div>;
}
