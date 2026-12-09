import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Building2, Clock3, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data.job || data.data?.job || data.data))
      .catch(error => toast.error(getErrorMessage(error, "Could not load this opportunity.")))
      .finally(() => setLoading(false));
  }, [id]);
  const apply = async () => {
    if (!user) { toast.error("Please sign in as a student to apply."); return; }
    setBusy(true);
    try { const { data } = await api.post(`/jobs/${id}/apply`); toast.success(data.message || "Application submitted!"); }
    catch (error) { toast.error(getErrorMessage(error, "Could not submit your application.")); }
    finally { setBusy(false); }
  };
  if (loading) return <div className="page-loader"><span className="spinner" />Loading opportunity…</div>;
  if (!job) return <main className="container page-shell"><div className="empty-state"><h2>Opportunity not found</h2><Link to="/jobs" className="text-link">Back to opportunities</Link></div></main>;
  return <main className="container page-shell detail-layout"><Link to="/jobs" className="back-link"><ArrowLeft size={17} /> Back to opportunities</Link><article className="detail-card"><div className="company-logo large"><Building2 size={28} /></div><span className="job-type">{job.jobType || job.type || "Opportunity"}</span><h1>{job.title || job.role}</h1><h3>{job.companyName || job.company?.name || job.company || "Company"}</h3><div className="job-meta detail-meta"><span><MapPin size={16} />{job.location || "Location not specified"}</span><span><Clock3 size={16} />{job.duration || job.experience || "Duration not specified"}</span></div><hr /><h2>About this opportunity</h2><p className="detail-description">{job.description || "The recruiter has not added a description yet."}</p>{job.skills?.length > 0 && <><h2>Skills</h2><div className="skill-tags">{job.skills.map(skill => <span key={skill}>{skill}</span>)}</div></>}<button className="button button-primary apply-button" onClick={apply} disabled={busy || user?.role === "recruiter" || user?.role === "admin"}>{busy ? "Submitting…" : "Apply for this opportunity"}</button>{!user && <p className="muted-small">You'll need to <Link to="/login">sign in</Link> before applying.</p>}</article></main>;
}
