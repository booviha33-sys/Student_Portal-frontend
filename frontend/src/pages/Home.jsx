import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, CheckCircle2, GraduationCap, Search, Sparkles, Users, FileCheck2, Compass, Send } from "lucide-react";
import api from "../services/api";
import JobCard from "../components/JobCard";

const samples = [
  { id: "sample-1", isSample: true, companyName: "Google", title: "Frontend Developer Intern", jobType: "Internship", location: "Bengaluru, India", duration: "3 months", category: "Technology" },
  { id: "sample-2", isSample: true, companyName: "Microsoft", title: "Software Engineer Intern", jobType: "Internship", location: "Hyderabad, India", duration: "6 months", category: "Engineering" },
  { id: "sample-3", isSample: true, companyName: "Zoho", title: "Python Developer", jobType: "Full-time", location: "Chennai, India", duration: "Entry level", category: "Development" }
];

export default function Home() {
  const [jobs, setJobs] = useState(samples);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  useEffect(() => {
    api.get("/jobs", { params: { limit: 3 } })
      .then(({ data }) => {
        const list = data.jobs || data.data?.jobs || data.data || [];
        if (Array.isArray(list) && list.length) setJobs(list.slice(0, 3));
      }).catch(() => {});
  }, []);
  const search = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    window.location.href = `/jobs?${params.toString()}`;
  };

  return <>
    <main id="top">
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Find the opportunity.<br /><span>Shape your future.</span></h1>
            <p className="hero-description">Discover internships and early-career jobs from companies that want to see your potential. Your next big step starts with one application.</p>
            <form className="hero-search" onSubmit={search}>
              <label><Search size={19} /><input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Job title, skill or company" aria-label="Job title, skill or company" /></label>
              <label><Compass size={19} /><input value={location} onChange={e => setLocation(e.target.value)} placeholder="City or location" aria-label="City or location" /></label>
              <button className="button button-primary" type="submit">Search jobs <ArrowRight size={17} /></button>
            </form>
            <div className="hero-assurance"><CheckCircle2 size={17} /> Opportunities for students, freshers and graduates</div>
          </div>
          <div className="hero-art" aria-label="Career growth illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-main-card"><div className="art-icon"><BriefcaseBusiness size={35} /></div><span className="art-kicker">YOUR CAREER, YOUR WAY</span><h3>Make your<br />next move.</h3><div className="art-progress"><span /><span /><span /></div></div>
            <div className="art-float art-float-top"><span className="float-icon green"><CheckCircle2 size={19} /></span><div><strong>Application ready</strong><small>You're one step closer</small></div></div>
            <div className="art-float art-float-bottom"><span className="float-icon purple"><Sparkles size={19} /></span><div><strong>New possibilities</strong><small>Find your perfect fit</small></div></div>
            <div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✦</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>Built for the next generation of professionals</span><div><span>STUDENTS</span><span>FRESH GRADUATES</span><span>RECRUITERS</span></div></div>
      </section>

      <section className="stats-strip"><div className="container stats-grid">
        <div><BriefcaseBusiness /><strong>Opportunities</strong><span>Explore roles that fit your goals</span></div>
        <div><Building2 /><strong>Companies</strong><span>Connect with growing teams</span></div>
        <div><GraduationCap /><strong>Student-first</strong><span>Designed for your career journey</span></div>
        <div><Users /><strong>One community</strong><span>Students and recruiters together</span></div>
      </div></section>

      <section className="section container" id="opportunities">
        <div className="section-heading-row"><div><span className="section-eyebrow">EXPLORE WHAT'S NEXT</span><h2>Opportunities worth<br className="desktop-break" /> getting excited about.</h2><p>Take a look at roles that can help turn what you know into what you can do.</p></div><Link to="/jobs" className="text-link">View all opportunities <ArrowUpRight size={17} /></Link></div>
        <div className="jobs-grid">{jobs.map((job, index) => <JobCard key={job._id || job.id || index} job={job} />)}</div>
        <p className="sample-note">Sample listings are shown when the jobs service is not connected. Live listings appear automatically when your backend is available.</p>
      </section>

      <section className="how-section" id="how-it-works"><div className="container">
        <div className="center-heading"><span className="section-eyebrow">A CLEARER WAY FORWARD</span><h2>From searching to starting.</h2><p>Everything you need to take the next step, all in one place.</p></div>
        <div className="steps-grid">
          <div className="step-card"><span className="step-index">01</span><div className="step-icon"><Users /></div><h3>Build your profile</h3><p>Showcase your education, skills, projects and experience in one professional profile.</p></div>
          <div className="step-card"><span className="step-index">02</span><div className="step-icon"><Search /></div><h3>Find your fit</h3><p>Explore internships and jobs based on your interests, skills and career goals.</p></div>
          <div className="step-card"><span className="step-index">03</span><div className="step-icon"><Send /></div><h3>Apply with confidence</h3><p>Submit applications and keep track of your progress from your dashboard.</p></div>
        </div>
      </div></section>

      <section className="cta-wrap container"><div className="cta-panel"><div><span className="section-eyebrow">YOUR FUTURE IS IN MOTION</span><h2>Ready to make your<br />next move?</h2><p>Create your profile and start exploring opportunities today.</p><Link to="/register" className="button button-light">Create your free account <ArrowRight size={17} /></Link></div><div className="cta-decoration"><FileCheck2 size={105} strokeWidth={1} /><Sparkles size={28} /></div></div></section>
    </main>
  </>;
}
