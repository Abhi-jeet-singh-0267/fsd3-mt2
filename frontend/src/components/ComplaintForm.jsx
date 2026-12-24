import { useState } from "react";
import { createComplaint } from "../services/complaint.service";

const initial = { studentName: "", rollNumber: "", email: "", category: "Classroom", location: "", description: "" };
const categories = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];

export default function ComplaintForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setMessage(""); setLoading(true);
    try {
      await createComplaint(form);
      setMessage("Complaint submitted successfully.");
      setForm(initial);
      onCreated?.();
    } catch (error) { setMessage(error.message); }
    finally { setLoading(false); }
  }

  return <form className="form-card" onSubmit={submit}>
    <div className="form-grid">
      <label>Student Name<input name="studentName" value={form.studentName} onChange={change} required /></label>
      <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="full">Location<input name="location" value={form.location} onChange={change} required /></label>
      <label className="full">Description<textarea name="description" value={form.description} onChange={change} rows="4" required /></label>
    </div>
    <button className="primary" disabled={loading}>{loading ? "Submitting..." : "Submit Complaint"}</button>
    {message && <p className="message">{message}</p>}
  </form>;
}
