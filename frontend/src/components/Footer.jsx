import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-about">
        <Link to="/" className="brand footer-brand"><span className="brand-mark"><BriefcaseBusiness size={20} /></span><span>Career<span className="brand-accent">Bridge</span></span></Link>
        <p>Helping students and fresh graduates take confident steps toward meaningful careers.</p>
      </div>
      <div><h4>Explore</h4><Link to="/jobs">Find opportunities</Link><Link to="/register">Create an account</Link><a href="/#how-it-works">How it works</a></div>
      <div><h4>For candidates</h4><Link to="/login">Student login</Link><Link to="/register">Join CareerBridge</Link><Link to="/student">Student dashboard</Link></div>
      <div className="footer-contact"><h4>Get in touch</h4><span><Mail size={16} /> Support through your portal administrator</span><span><MapPin size={16} /> India</span></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CareerBridge. All rights reserved.</span><a href="#top">Back to top <ArrowUpRight size={15} /></a></div>
  </footer>;
}
