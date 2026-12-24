import StatusBadge from "./StatusBadge";

export default function ComplaintList({ complaints, onView, onDelete }) {
  if (!complaints.length) return <p className="empty">No complaints found.</p>;
  return <div className="table-wrap"><table>
    <thead><tr><th>Student</th><th>Roll No.</th><th>Category</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>{complaints.map(c => <tr key={c._id}>
      <td>{c.studentName}</td><td>{c.rollNumber}</td><td>{c.category}</td><td>{c.location}</td>
      <td><StatusBadge status={c.status} /></td>
      <td className="actions"><button onClick={() => onView(c._id)}>View</button><button className="danger-text" onClick={() => onDelete(c._id)}>Delete</button></td>
    </tr>)}</tbody>
  </table></div>;
}
