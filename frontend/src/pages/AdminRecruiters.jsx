
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Building2,
  Users,
  UserCheck,
  UserX,
  Mail,
  Globe,
  Trash2
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../services/api";

export default function AdminRecruiters() {
  const [recruiters, setRecruiters] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const fetchRecruiters = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/recruiters", {
        params: { limit: 100 }
      });

      const result = response.data?.data || response.data;
      setRecruiters(result.recruiters || []);
    } catch (error) {
      console.error("Recruiter loading error:", error);
      toast.error(
        error.response?.data?.message || "Unable to load recruiters."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  const filteredRecruiters = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return recruiters;

    return recruiters.filter((recruiter) => {
      const name = recruiter.fullName || "";
      const email = recruiter.email || "";
      const company = recruiter.recruiterProfile?.companyName || "";

      return (
        name.toLowerCase().includes(query) ||
        email.toLowerCase().includes(query) ||
        company.toLowerCase().includes(query)
      );
    });
  }, [recruiters, search]);

  const activeCount = recruiters.filter(
    (recruiter) => recruiter.isActive
  ).length;

  const inactiveCount = recruiters.length - activeCount;

  const handleStatusChange = async (recruiter) => {
    const newStatus = !recruiter.isActive;

    try {
      setUpdatingId(recruiter._id);

      const response = await api.patch(
        `/admin/recruiters/${recruiter._id}/status`,
        { isActive: newStatus }
      );

      const updatedRecruiter =
        response.data?.data?.recruiter;

      setRecruiters((previous) =>
        previous.map((item) =>
          item._id === recruiter._id
            ? {
                ...item,
                isActive: updatedRecruiter?.isActive ?? newStatus
              }
            : item
        )
      );

      toast.success(
        `Recruiter ${newStatus ? "activated" : "deactivated"} successfully.`
      );
    } catch (error) {
      console.error("Recruiter status error:", error);
      toast.error(
        error.response?.data?.message || "Unable to update recruiter."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const handleDelete = async (recruiter) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${recruiter.fullName}'s recruiter account?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(recruiter._id);

      await api.delete(`/admin/recruiters/${recruiter._id}`);

      setRecruiters((previous) =>
        previous.filter((item) => item._id !== recruiter._id)
      );

      toast.success("Recruiter account deleted successfully.");
    } catch (error) {
      console.error("Recruiter delete error:", error);
      toast.error(
        error.response?.data?.message || "Unable to delete recruiter."
      );
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="container page-shell admin-recruiters-page">
      <div className="admin-recruiters-heading">
        <div>
          <span className="section-eyebrow">
            ADMINISTRATION WORKSPACE
          </span>

          <h1>Manage Recruiters</h1>

          <p>
            View, search and manage registered recruiter accounts.
          </p>
        </div>

        <button
          type="button"
          className="button button-secondary"
          onClick={fetchRecruiters}
          disabled={loading}
        >
          <RefreshCw size={16} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      <div className="admin-recruiter-stats">
        <div className="admin-recruiter-stat">
          <span className="recruiter-stat-icon purple">
            <Users size={23} />
          </span>
          <strong>{loading ? "..." : recruiters.length}</strong>
          <p>Recruiters displayed</p>
        </div>

        <div className="admin-recruiter-stat">
          <span className="recruiter-stat-icon green">
            <UserCheck size={23} />
          </span>
          <strong>{loading ? "..." : activeCount}</strong>
          <p>Active accounts</p>
        </div>

        <div className="admin-recruiter-stat">
          <span className="recruiter-stat-icon orange">
            <UserX size={23} />
          </span>
          <strong>{loading ? "..." : inactiveCount}</strong>
          <p>Inactive accounts</p>
        </div>
      </div>

      <section className="admin-recruiter-panel">
        <div className="admin-recruiter-panel-heading">
          <div>
            <h2>Registered recruiters</h2>
            <p>Search and manage recruiter accounts.</p>
          </div>
        </div>

        <div className="admin-recruiter-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search by recruiter name, email or company..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading ? (
          <div className="admin-recruiter-message">
            Loading recruiter accounts...
          </div>
        ) : filteredRecruiters.length === 0 ? (
          <div className="admin-recruiter-message">
            <Building2 size={35} />
            <h3>No recruiters found</h3>
            <p>
              {search
                ? "Try another search term."
                : "No recruiter accounts have been registered yet."}
            </p>
          </div>
        ) : (
          <div className="admin-recruiter-list">
            {filteredRecruiters.map((recruiter) => (
              <article
                className="admin-recruiter-card"
                key={recruiter._id}
              >
                <div className="admin-recruiter-avatar">
                  {(recruiter.fullName || "R")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className="admin-recruiter-details">
                  <h3>{recruiter.fullName || "Unnamed recruiter"}</h3>

                  <p>
                    <Mail size={14} />
                    {recruiter.email}
                  </p>

                  <p>
                    <Building2 size={14} />
                    {recruiter.recruiterProfile?.companyName ||
                      "Company not provided"}
                  </p>

                  {recruiter.recruiterProfile?.companyWebsite && (
                    <p>
                      <Globe size={14} />
                      {recruiter.recruiterProfile.companyWebsite}
                    </p>
                  )}

                  <span
                    className={`admin-recruiter-status ${
                      recruiter.isActive ? "active" : "inactive"
                    }`}
                  >
                    {recruiter.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="admin-recruiter-actions">
                  <button
                    type="button"
                    className="button button-secondary"
                    disabled={
                      updatingId === recruiter._id ||
                      deletingId === recruiter._id
                    }
                    onClick={() => handleStatusChange(recruiter)}
                  >
                    {updatingId === recruiter._id
                      ? "Updating..."
                      : recruiter.isActive
                        ? "Deactivate"
                        : "Activate"}
                  </button>

                  <button
                    type="button"
                    className="admin-recruiter-delete"
                    title="Delete recruiter"
                    aria-label={`Delete ${recruiter.fullName}`}
                    disabled={
                      deletingId === recruiter._id ||
                      updatingId === recruiter._id
                    }
                    onClick={() => handleDelete(recruiter)}
                  >
                    <Trash2 size={17} />
                    {deletingId === recruiter._id ? "Deleting..." : ""}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
