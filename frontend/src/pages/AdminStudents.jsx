
import { useEffect, useState } from "react";
import {
  Search,
  Users,
  RefreshCw,
  UserCheck,
  UserX,
  Trash2,
  Mail,
  GraduationCap
} from "lucide-react";
import toast from "react-hot-toast";
import api, { getErrorMessage } from "../services/api";

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/students", {
        params: { search, page: 1, limit: 100 }
      });

      const payload = response.data.data || response.data;
      setStudents(payload.students || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to load students."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchStudents, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const toggleStatus = async (student) => {
    try {
      setUpdatingId(student._id);

      const response = await api.patch(
        `/admin/students/${student._id}/status`,
        { isActive: !student.isActive }
      );

      const updatedStudent =
        response.data.data?.student;

      setStudents((current) =>
        current.map((item) =>
          item._id === student._id
            ? updatedStudent || {
                ...item,
                isActive: !student.isActive
              }
            : item
        )
      );

      toast.success(
        `Student ${student.isActive ? "deactivated" : "activated"} successfully.`
      );
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to update student."));
    } finally {
      setUpdatingId(null);
    }
  };

  const removeStudent = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.fullName}'s account?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(student._id);

      await api.delete(`/admin/students/${student._id}`);

      setStudents((current) =>
        current.filter((item) => item._id !== student._id)
      );

      toast.success("Student account deleted successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to delete student."));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <main className="container page-shell admin-students-page">
      <div className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">ADMINISTRATION</span>
          <h1>Manage Students</h1>
          <p>View, search and manage registered student accounts.</p>
        </div>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-stat-card">
          <span className="dash-icon violet">
            <Users size={23} />
          </span>
          <strong>{students.length}</strong>
          <p>Students displayed</p>
        </div>

        <div className="dashboard-stat-card">
          <span className="dash-icon mint">
            <UserCheck size={23} />
          </span>
          <strong>{students.filter((s) => s.isActive).length}</strong>
          <p>Active accounts</p>
        </div>

        <div className="dashboard-stat-card">
          <span className="dash-icon peach">
            <UserX size={23} />
          </span>
          <strong>{students.filter((s) => !s.isActive).length}</strong>
          <p>Inactive accounts</p>
        </div>
      </div>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Registered students</h2>
            <p>Search and manage student accounts.</p>
          </div>

          <button
            className="button button-secondary"
            onClick={fetchStudents}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="admin-student-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search by student name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="admin-empty">Loading students...</p>
        ) : students.length === 0 ? (
          <div className="admin-empty">
            <Users size={35} />
            <h3>No students found</h3>
            <p>There are no matching student accounts.</p>
          </div>
        ) : (
          <div className="admin-student-list">
            {students.map((student) => (
              <article className="admin-student-card" key={student._id}>
                <div className="admin-student-avatar">
                  {student.fullName?.charAt(0)?.toUpperCase() || "S"}
                </div>

                <div className="admin-student-details">
                  <h3>{student.fullName}</h3>
                  <p><Mail size={14} /> {student.email}</p>
                  <p>
                    <GraduationCap size={14} />
                    {student.studentProfile?.college || "College not provided"}
                  </p>
                  <span className={`admin-status ${student.isActive ? "active" : "inactive"}`}>
                    {student.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="admin-student-actions">
                  <button
                    className="button button-secondary"
                    disabled={updatingId === student._id}
                    onClick={() => toggleStatus(student)}
                  >
                    {student.isActive ? "Deactivate" : "Activate"}
                  </button>

                  <button
                    className="admin-delete-button"
                    title="Delete student"
                    disabled={updatingId === student._id}
                    onClick={() => removeStudent(student)}
                  >
                    <Trash2 size={17} />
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
