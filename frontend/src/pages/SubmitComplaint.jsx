import ComplaintForm from "../components/ComplaintForm";
export default function SubmitComplaint({ onCreated }) {
  return <section><p className="eyebrow">NEW REQUEST</p><h1>Submit a Complaint</h1><p className="muted">Tell us about a campus facility issue.</p><ComplaintForm onCreated={onCreated} /></section>;
}
