import { ArrowUpRight, Building2, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  const id = job._id || job.id;
  const company = job.companyName || job.company?.name || job.company || "Company";
  const title = job.title || job.role || "Opportunity";
  const location = job.location || "Location not specified";
  const type = job.jobType || job.type || "Opportunity";
  const isSample = job.isSample;
  return <article className="job-card">
    <div className="job-card-head">
      <div className="company-logo"><Building2 size={23} /></div>
      <span className="job-type">{type}</span>
    </div>
    <p className="company-name">{company}</p>
    <h3>{title}</h3>
    <div className="job-meta"><span><MapPin size={15} />{location}</span><span><Clock3 size={15} />{job.duration || job.experience || "Details on listing"}</span></div>
    <div className="job-card-bottom">
      <span className="job-category">{job.category || job.workMode || "Career opportunity"}</span>
      {isSample ? <span className="sample-label">Sample</span> : <Link to={`/jobs/${id}`} className="round-link" aria-label={`View ${title}`}><ArrowUpRight size={19} /></Link>}
    </div>
  </article>;
}
