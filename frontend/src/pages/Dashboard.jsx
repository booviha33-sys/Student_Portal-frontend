
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  FileText,
  Users,
  UserRound,
  Building2,
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
  ArrowUpRight,
  PlusCircle,
  GraduationCap,
  RefreshCw
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard({ role: propRole }) {
  const { user } = useAuth();

  const role = propRole || user?.role || "student";
  const isAdmin = role === "admin";
  const isRecruiter = role === "recruiter";

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const endpoint = isAdmin
    ? "/admin/dashboard"
    : isRecruiter
      ? "/recruiters/dashboard"
      : "/auth/student-dashboard";

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(endpoint);
      setData(response.data?.data || response.data);
    } catch (err) {
      console.error("Dashboard API error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [endpoint]);

  const stats = isAdmin
    ? [
        {
          label: "Total opportunities",
          value: data?.stats?.totalJobs,
          icon: Briefcase
        },
        {
          label: "Total applications",
          value: data?.stats?.totalApplications,
          icon: FileText
        },
        {
          label: "Registered users",
          value: data?.stats?.totalUsers,
          icon: Users
        },
        {
          label: "Pending approvals",
          value: data?.stats?.pendingApprovals,
          icon: ClipboardCheck
        }
      ]
    : isRecruiter
      ? [
          {
            label: "Jobs posted",
            value: data?.stats?.totalJobs,
            icon: Briefcase
          },
          {
            label: "Applications",
            value: data?.stats?.totalApplications,
            icon: FileText
          },
          {
            label: "Shortlisted",
            value: data?.stats?.shortlistedApplications,
            icon: Users
          }
        ]
      : [
          {
            label: "Available opportunities",
            value: data?.stats?.totalJobs,
            icon: Briefcase
          },
          {
            label: "Applications",
            value: data?.stats?.totalApplications,
            icon: FileText
          },
          {
            label: "Profile activity",
            value: data?.stats?.totalUsers,
            icon: Users
          }
        ];

  const adminActions = [
    {
      title: "Manage students",
      description: "View and manage student accounts",
      icon: GraduationCap,
      path: "/admin/students"
    },
    {
      title: "Manage recruiters",
      description: "Verify and manage company accounts",
      icon: Building2,
      path: "/admin/recruiters"
    }
  ];

  const recruiterActions = [
    {
      title: "Manage opportunities",
      description: "Create and manage job postings",
      icon: Briefcase,
      path: "/recruiter/jobs"
    },
    {
      title: "View applicants",
      description: "Review candidate applications",
      icon: Users,
      path: "/recruiter/applicants"
    },
    {
      title: "Company profile",
      description: "Update company information",
      icon: Building2,
      path: "/profile"
    }
  ];

  const studentActions = [
    {
      title: "Explore opportunities",
      description: "Find internships and jobs",
      icon: Briefcase,
      path: "/jobs"
    },
    {
      title: "Update your profile",
      description: "Keep your details up to date",
      icon: UserRound,
      path: "/profile"
    },
    {
      title: "Track applications",
      description: "Review your application progress",
      icon: FileText,
      path: "/applications"
    }
  ];

  const actions = isAdmin
    ? adminActions
    : isRecruiter
      ? recruiterActions
      : studentActions;

  return (
    <div className="container page-shell dashboard-page">

      {/* Welcome section */}
      <section className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">
            {isAdmin ? "ADMINISTRATION WORKSPACE" : "YOUR WORKSPACE"}
          </span>

          <h1>
            {isAdmin
              ? "Admin overview"
              : isRecruiter
                ? "Recruiter dashboard"
                : "Student dashboard"}
          </h1>

          <p>
            Welcome back, {user?.fullName || user?.name || "there"}.
            {isAdmin
              ? " Manage and monitor your CareerBridge platform."
              : " Here's your career activity at a glance."}
          </p>
        </div>

        {isRecruiter && (
          <Link
            to="/recruiter/jobs"
            className="button button-primary"
          >
            <PlusCircle size={17} />
            Manage opportunities
          </Link>
        )}
      </section>

      {/* Error section */}
      {error && (
        <div className="dashboard-status">
          <p>{error}</p>

          <button
            type="button"
            className="button button-secondary"
            onClick={fetchDashboard}
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="dashboard-cards">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="dashboard-stat-card"
              key={item.label}
            >
              <span className="dash-icon violet">
                <Icon size={23} />
              </span>

              <strong>
                {loading ? "..." : item.value ?? 0}
              </strong>

              <p>{item.label}</p>
            </div>
          );
        })}
      </section>

      {/* Admin information */}
      {isAdmin && (
        <section className="dashboard-panel admin-welcome-panel">
          <div className="panel-heading">
            <div>
              <h2>Platform management</h2>
              <p>
                Manage users and recruiters from one place.
              </p>
            </div>
          </div>

          <div className="admin-info">
            <ShieldCheck size={25} />

            <div>
              <strong>Administrator access</strong>
              <p>
                You are signed in with administrator privileges.
                Use the management sections below to maintain the platform.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Quick actions */}
      <section className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>
              {isAdmin ? "Management sections" : "Quick actions"}
            </h2>

            <p>
              {isAdmin
                ? "Choose a section to manage CareerBridge."
                : "Pick up where you left off."}
            </p>
          </div>
        </div>

        <div className={`quick-actions ${isAdmin ? "admin-actions" : ""}`}>
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                to={action.path}
                key={action.title}
              >
                <Icon size={23} />

                <span>
                  <strong>{action.title}</strong>
                  <small>{action.description}</small>
                </span>

                <ArrowUpRight size={19} />
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
}
