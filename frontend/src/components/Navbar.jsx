export default function Navbar({ page, setPage }) {
  const links = [["dashboard", "Dashboard"], ["submit", "Submit Complaint"], ["complaints", "All Complaints"]];
  return (
    <header className="navbar">
      <div className="brand">CampusCare</div>
      <nav>{links.map(([id, label]) =>
        <button key={id} className={page === id ? "nav-link active" : "nav-link"} onClick={() => setPage(id)}>{label}</button>
      )}</nav>
    </header>
  );
}
