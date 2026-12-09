import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import api from "../services/api";

export default function Applications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/students/applications").then(({ data }) => setItems(data.applications || data.data?.applications || data.data || [])).catch(() => setItems([])).finally(() => setLoading(false)); }, []);
  return <main className="container page-shell"><div className="page-heading"><span className="section-eyebrow">YOUR PROGRESS</span><h1>My applications</h1><p>Keep an eye on the opportunities you've applied for.</p></div>{loading ? <div className="page-loader"><span className="spinner" />Loading applications…</div> : items.length ? <div className="table-wrap"><table><thead><tr><th>Opportunity</th><th>Company</th><th>Applied on</th><th>Status</th></tr></thead><tbody>{items.map((item, i) => <tr key={item._id || i}><td>{item.job?.title || item.jobTitle || "Opportunity"}</td><td>{item.job?.companyName || item.companyName || "—"}</td><td>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—"}</td><td><span className="status-pill">{item.status || "Submitted"}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><FileText size={32} /><h3>No applications yet</h3><p>When you apply for an opportunity, it will appear here.</p></div>}</main>;
}
