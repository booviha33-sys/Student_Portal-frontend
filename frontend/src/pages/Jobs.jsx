import { useEffect, useState } from "react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import JobCard from "../components/JobCard";

const demo = [
  { id: "demo-a", isSample: true, companyName: "Google", title: "Frontend Developer Intern", jobType: "Internship", location: "Bengaluru, India", duration: "3 months", category: "Technology" },
  { id: "demo-b", isSample: true, companyName: "Microsoft", title: "Software Engineer Intern", jobType: "Internship", location: "Hyderabad, India", duration: "6 months", category: "Engineering" },
  { id: "demo-c", isSample: true, companyName: "Zoho", title: "Python Developer", jobType: "Full-time", location: "Chennai, India", duration: "Entry level", category: "Development" }
];

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(params.get("keyword") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [type, setType] = useState(params.get("type") || "");
  const [sample, setSample] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.get("/jobs", { params: Object.fromEntries(params.entries()) })
      .then(({ data }) => {
        const list = data.jobs || data.data?.jobs || data.data || [];
        if (active) { setJobs(Array.isArray(list) ? list : []); setSample(false); }
      })
      .catch(() => { if (active) { setJobs(demo); setSample(true); } })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [params]);

  const submit = e => { e.preventDefault(); const next = {}; if (keyword.trim()) next.keyword = keyword.trim(); if (location.trim()) next.location = location.trim(); if (type) next.type = type; setParams(next); };
  return <main className="page-shell container">
    <div className="page-heading"><span className="section-eyebrow">FIND YOUR NEXT STEP</span><h1>Explore opportunities</h1><p>Search internships and jobs that match your interests and ambitions.</p></div>
    <form className="filter-bar" onSubmit={submit}><label><Search size={18} /><input placeholder="Role, skill or company" value={keyword} onChange={e => setKeyword(e.target.value)} /></label><label><MapPin size={18} /><input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} /></label><label className="select-filter"><SlidersHorizontal size={17} /><select value={type} onChange={e => setType(e.target.value)}><option value="">All types</option><option>Internship</option><option>Full-time</option><option>Part-time</option></select></label><button className="button button-primary">Search</button></form>
    {sample && <div className="notice">Showing sample listings because the jobs API could not be reached. These are not live vacancies.</div>}
    <div className="results-line"><strong>{loading ? "Loading opportunities…" : `${jobs.length} opportunities found`}</strong><span>Newest opportunities</span></div>
    {loading ? <div className="page-loader"><span className="spinner" />Loading jobs…</div> : jobs.length ? <div className="jobs-grid">{jobs.map((job, i) => <JobCard key={job._id || job.id || i} job={job} />)}</div> : <div className="empty-state"><Search size={30} /><h3>No opportunities found</h3><p>Try changing your keywords or location.</p><button className="button button-outline" onClick={() => { setKeyword(""); setLocation(""); setType(""); setParams({}); }}>Clear filters</button></div>}
  </main>;
}
