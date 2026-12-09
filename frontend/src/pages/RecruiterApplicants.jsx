
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Users, FileText, RefreshCw } from "lucide-react";
import api, { getErrorMessage } from "../services/api";

export default function RecruiterApplicants() {
  const { jobId } = useParams();

  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(jobId || "");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const response = await api.get("/recruiters/jobs");
      const recruiterJobs = response.data?.jobs || [];
      setJobs(recruiterJobs);

      if (!selectedJobId && recruiterJobs.length > 0) {
        setSelectedJobId(recruiterJobs[0]._id);
      }
    } catch (err) {
      setError(getErrorMessage(err, "Unable to load your jobs."));
      setLoading(false);
    }
  };

  const fetchApplicants = async (id) => {
    if (!id) {
      setApplications([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/recruiters/jobs/${id}/applicants`
      );

      setApplications(response.data?.applications || []);
    } catch (err) {
      setError(getErrorMessage(err, "Unable to load applicants."));
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if (selectedJobId) {
      fetchApplicants(selectedJobId);
    } else if (jobs.length === 0) {
      setLoading(false);
    }
  }, [selectedJobId]);

  const selectedJob = jobs.find((job) => job._id === selectedJobId);

  return (
    <div className="container page-shell">
      <section className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Applicants</h1>
          <p>Review candidates who have applied to your opportunities.</p>
        </div>

        <Link to="/recruiter/jobs" className="button button-secondary">
          <ArrowLeft size={17} />
          Back to opportunities
        </Link>
      </section>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Select opportunity</h2>
            <p>Choose a posting to view its applicants.</p>
          </div>
        </div>

        <select
          value={selectedJobId}
          onChange={(e) => setSelectedJobId(e.target.value)}
          style={{ width: "100%", maxWidth: 500, padding: 12 }}
        >
          <option value="">Select a job</option>
          {jobs.map((job) => (
            <option key={job._id} value={job._id}>
              {job.title}
            </option>
          ))}
        </select>
      </section>

      <section className="dashboard-panel" style={{ marginTop: 24 }}>
        <div className="panel-heading">
          <div>
            <h2>{selectedJob?.title || "Applications received"}</h2>
            <p>{applications.length} applicant(s)</p>
          </div>

          <button
            type="button"
            className="button button-secondary"
            onClick={() => fetchApplicants(selectedJobId)}
            disabled={!selectedJobId || loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading applicants...</p>
        ) : error ? (
          <div className="dashboard-status">
            <p>{error}</p>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => fetchApplicants(selectedJobId)}
            >
              Retry
            </button>
          </div>
        ) : !selectedJobId ? (
          <div style={{ textAlign: "center", padding: 35 }}>
            <BriefcasePlaceholder />
            <h3>No opportunities available</h3>
            <p>Create an opportunity first to receive applications.</p>
            <Link to="/recruiter/jobs" className="button button-primary">
              Manage opportunities
            </Link>
          </div>
        ) : applications.length === 0 ? (
          <div style={{ textAlign: "center", padding: 35 }}>
            <Users size={38} />
            <h3>No applicants yet</h3>
            <p>Applications will appear here when students apply.</p>
          </div>
        ) : (
          <div>
            {applications.map((application) => {
              const student = application.student || {};
              const studentProfile = student.studentProfile || {};

              return (
                <article
                  key={application._id}
                  className="dashboard-stat-card"
                  style={{ marginBottom: 14, padding: 22 }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 15,
                    flexWrap: "wrap"
                  }}>
                    <div>
                      <h3>{student.fullName || "Student"}</h3>
                      <p>{student.email || "Email not available"}</p>
                      <p>{student.phone || "Phone not available"}</p>
                      <p>
                        Applied:{" "}
                        {application.appliedAt
                          ? new Date(application.appliedAt).toLocaleDateString()
                          : "Date unavailable"}
                      </p>
                      <p>
                        Status: <strong>{application.status || "Applied"}</strong>
                      </p>
                    </div>

                    {studentProfile.resumeUrl && (
                      <a
                        href={studentProfile.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button button-secondary"
                      >
                        <FileText size={16} />
                        View resume
                      </a>
                    )}
                  </div>

                  {Array.isArray(studentProfile.skills) &&
                    studentProfile.skills.length > 0 && (
                      <p style={{ marginTop: 12 }}>
                        <strong>Skills:</strong>{" "}
                        {studentProfile.skills.join(", ")}
                      </p>
                    )}

                  {studentProfile.college && (
                    <p>
                      <strong>College:</strong> {studentProfile.college}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function BriefcasePlaceholder() {
  return <Users size={38} />;
}
