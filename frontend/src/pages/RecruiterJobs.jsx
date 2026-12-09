
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  PlusCircle,
  Briefcase,
  Pencil,
  Trash2,
  Users,
  X,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";
import api, { getErrorMessage } from "../services/api";

const initialForm = {
  title: "",
  jobType: "Internship",
  location: "",
  duration: "",
  category: "",
  description: "",
  skills: "",
  openings: 1,
  salary: "",
  deadline: "",
};

export default function RecruiterJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/recruiters/jobs");
      setJobs(response.data?.jobs || []);
    } catch (err) {
      setError(getErrorMessage(err, "Unable to load your opportunities."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (job) => {
    setEditingId(job._id);
    setForm({
      title: job.title || "",
      jobType: job.jobType || "Internship",
      location: job.location || "",
      duration: job.duration || "",
      category: job.category || "",
      description: job.description || "",
      skills: Array.isArray(job.skills) ? job.skills.join(", ") : "",
      openings: job.openings ?? 1,
      salary: job.salary ?? "",
      deadline: job.deadline
        ? new Date(job.deadline).toISOString().split("T")[0]
        : "",
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Please enter the title and description.");
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      openings: Number(form.openings),
      deadline: form.deadline || null,
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/recruiters/jobs/${editingId}`, payload);
        toast.success("Opportunity updated successfully.");
      } else {
        await api.post("/recruiters/jobs", payload);
        toast.success("Opportunity created successfully.");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
      await fetchJobs();
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to save opportunity."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (jobId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity? Its applications will also be deleted."
    );

    if (!confirmed) return;

    try {
      await api.delete(`/recruiters/jobs/${jobId}`);
      toast.success("Opportunity deleted successfully.");
      await fetchJobs();
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to delete opportunity."));
    }
  };

  return (
    <div className="container page-shell">
      <section className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Manage opportunities</h1>
          <p>Create, update and manage your job and internship postings.</p>
        </div>

        <button
          type="button"
          className="button button-primary"
          onClick={openCreateForm}
        >
          <PlusCircle size={18} />
          Create opportunity
        </button>
      </section>

      {showForm && (
        <section className="dashboard-panel" style={{ marginBottom: 24 }}>
          <div className="panel-heading">
            <div>
              <h2>{editingId ? "Edit opportunity" : "Create opportunity"}</h2>
              <p>Enter the details of your job or internship.</p>
            </div>

            <button
              type="button"
              className="button button-secondary"
              onClick={() => setShowForm(false)}
            >
              <X size={17} />
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Job title *
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer Intern"
                required
              />
            </label>

            <label>
              Job type *
              <select
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
                required
              >
                <option value="Internship">Internship</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </label>

            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Chennai / Remote"
              />
            </label>

            <label>
              Duration
              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="e.g. 3 months"
              />
            </label>

            <label>
              Category
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Software Development"
              />
            </label>

            <label>
              Number of openings
              <input
                type="number"
                name="openings"
                min="1"
                value={form.openings}
                onChange={handleChange}
              />
            </label>

            <label>
              Salary / Stipend
              <input
                name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="e.g. ₹10,000/month"
              />
            </label>

            <label>
              Application deadline
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
              />
            </label>

            <label style={{ gridColumn: "1 / -1" }}>
              Required skills (comma separated)
              <input
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="React, JavaScript, Node.js"
              />
            </label>

            <label style={{ gridColumn: "1 / -1" }}>
              Job description *
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the role, responsibilities and requirements..."
                rows={5}
                required
              />
            </label>

            <div style={{ gridColumn: "1 / -1" }}>
              <button
                type="submit"
                className="button button-primary"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update opportunity"
                    : "Publish opportunity"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Your opportunities</h2>
            <p>{jobs.length} posting(s) created</p>
          </div>

          <button
            type="button"
            className="button button-secondary"
            onClick={fetchJobs}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading your opportunities...</p>
        ) : error ? (
          <div className="dashboard-status">
            <p>{error}</p>
            <button
              type="button"
              className="button button-secondary"
              onClick={fetchJobs}
            >
              Retry
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 15px" }}>
            <Briefcase size={38} />
            <h3>No opportunities yet</h3>
            <p>Create your first job or internship posting.</p>
            <button
              type="button"
              className="button button-primary"
              onClick={openCreateForm}
            >
              <PlusCircle size={17} />
              Create opportunity
            </button>
          </div>
        ) : (
          <div className="recruiter-job-list">
            {jobs.map((job) => (
              <article
                key={job._id}
                className="dashboard-stat-card"
                style={{ marginBottom: 14, padding: 22 }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                  flexWrap: "wrap"
                }}>
                  <div>
                    <h3>{job.title}</h3>
                    <p>
                      {job.companyName} · {job.jobType} · {job.location || "Location not specified"}
                    </p>
                    <p>
                      Status: <strong>{job.status || "Pending"}</strong>
                    </p>
                    <p>
                      Openings: {job.openings ?? 1}
                    </p>
                  </div>

                  <div style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    flexWrap: "wrap"
                  }}>
                    <Link
                      to={`/recruiter/jobs/${job._id}/applicants`}
                      className="button button-secondary"
                    >
                      <Users size={16} />
                      Applicants
                    </Link>

                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => openEditForm(job)}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => handleDelete(job._id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
