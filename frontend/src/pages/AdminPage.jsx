
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const sections = {
  "/admin/students": {
    title: "Manage students",
    description: "View and manage registered student accounts."
  },
  "/admin/recruiters": {
    title: "Manage recruiters",
    description: "Review and manage recruiter and company accounts."
  },
  "/admin/jobs": {
    title: "Approve opportunities",
    description: "Review job and internship postings."
  },
  "/admin/applications": {
    title: "Manage applications",
    description: "Monitor student applications."
  },
  "/admin/analytics": {
    title: "Reports and analytics",
    description: "View CareerBridge platform performance."
  },
  "/admin/feedback": {
    title: "Feedback and complaints",
    description: "Review feedback and user reports."
  }
};

export default function AdminPage() {
  const location = useLocation();
  const section = sections[location.pathname];

  if (!section) {
    return <main className="container page-shell"><h1>Section not found</h1></main>;
  }

  return (
    <main className="container page-shell">
      <Link to="/admin/dashboard" className="button button-secondary">
        <ArrowLeft size={17} /> Back to dashboard
      </Link>

      <div className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">ADMINISTRATION</span>
          <h1>{section.title}</h1>
          <p>{section.description}</p>
        </div>
      </div>

      <div className="dashboard-panel">
        <div className="admin-info">
          <ShieldCheck size={25} />
          <div>
            <strong>{section.title}</strong>
            <p>
              This management section is ready for implementation.
              Its data and management actions will be connected to the backend next.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
