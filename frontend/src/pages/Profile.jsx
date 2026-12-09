
import { useEffect, useRef, useState } from "react";
import {
  Save,
  UserRound,
  Upload,
  FileText,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: user?.fullName || user?.name || "",
    phone: "",
    college: "",
    degree: "",
    graduationYear: "",
    skills: "",
  });

  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");

  // Load student profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await api.get("/students/profile");

        const p =
          data.profile ||
          data.data?.profile ||
          data.data ||
          {};

        const student = p.studentProfile || {};

        setForm({
          fullName: p.fullName || user?.fullName || user?.name || "",
          phone: p.phone || "",
          college: student.college || p.college || "",
          degree: student.degree || p.degree || "",
          graduationYear:
            student.graduationYear || p.graduationYear || "",
          skills: Array.isArray(student.skills || p.skills)
            ? (student.skills || p.skills).join(", ")
            : "",
        });

        setResumeUrl(
          student.resumeUrl || p.resumeUrl || ""
        );
      } catch (error) {
        toast.error(
          getErrorMessage(error, "Could not load profile.")
        );
      }
    };

    loadProfile();
  }, [user]);

  // Update form fields
  const update = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  // Save student profile
  const submit = async (e) => {
    e.preventDefault();

    setBusy(true);

    try {
      const payload = {
        fullName: form.fullName,
        phone: form.phone,
        studentProfile: {
          college: form.college,
          degree: form.degree,
          graduationYear: form.graduationYear
            ? Number(form.graduationYear)
            : null,
          skills: form.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        },
      };

      const { data } = await api.put(
        "/students/profile",
        payload
      );

      toast.success(data.message || "Profile updated.");
    } catch (error) {
      toast.error(
        getErrorMessage(error, "Could not update profile.")
      );
    } finally {
      setBusy(false);
    }
  };

  // Select resume PDF
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      toast.error("Please select a PDF resume.");
      setSelectedFile(null);
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  // Upload resume to Cloudinary
  const handleResumeUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a PDF resume first.");
      return;
    }

    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      toast.error("Only PDF resumes are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", selectedFile);

    setUploading(true);

    try {
      const { data } = await api.post(
        "/uploads/resume",
        formData
      );

      const resume =
        data.resume ||
        data.data?.resume ||
        {};

      if (!resume.url) {
        throw new Error(
          "Upload completed, but the resume URL was not returned."
        );
      }

      setResumeUrl(resume.url);
      setSelectedFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      toast.success(
        data.message || "Resume uploaded successfully."
      );
    } catch (error) {
      console.error("Resume upload error:", error);

      toast.error(
        getErrorMessage(error, "Resume upload failed.")
      );
    } finally {
      setUploading(false);
    }
  };

  // Remove selected file
  const removeSelectedFile = () => {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <main className="container page-shell profile-page">
      <div className="page-heading">
        <span className="section-eyebrow">
          YOUR DETAILS
        </span>

        <h1>Profile settings</h1>

        <p>
          Keep your professional information current so
          recruiters can understand your strengths.
        </p>
      </div>

      {/* Personal and academic details */}
      <form className="profile-form" onSubmit={submit}>
        <div className="profile-form-title">
          <span className="dash-icon violet">
            <UserRound />
          </span>

          <div>
            <h2>Personal and academic details</h2>
            <p>Fields marked with * are required.</p>
          </div>
        </div>

        <div className="form-grid">
          <label>
            Full name *
            <input
              required
              value={form.fullName}
              onChange={(e) =>
                update("fullName", e.target.value)
              }
            />
          </label>

          <label>
            Email address
            <input
              disabled
              value={user?.email || ""}
            />
          </label>

          <label>
            Phone number
            <input
              value={form.phone}
              onChange={(e) =>
                update("phone", e.target.value)
              }
            />
          </label>

          <label>
            College / University
            <input
              value={form.college}
              onChange={(e) =>
                update("college", e.target.value)
              }
            />
          </label>

          <label>
            Degree / Department
            <input
              value={form.degree}
              onChange={(e) =>
                update("degree", e.target.value)
              }
            />
          </label>

          <label>
            Graduation year
            <input
              type="number"
              min="2020"
              max="2040"
              value={form.graduationYear || ""}
              onChange={(e) =>
                update("graduationYear", e.target.value)
              }
            />
          </label>

          <label className="full-field">
            Skills
            <textarea
              rows="3"
              placeholder="React, Python, SQL (separate with commas)"
              value={form.skills}
              onChange={(e) =>
                update("skills", e.target.value)
              }
            />
          </label>
        </div>

        <button
          className="button button-primary"
          type="submit"
          disabled={busy}
        >
          <Save size={17} />
          {busy ? "Saving..." : "Save profile"}
        </button>
      </form>

      {/* Resume upload section */}
      <section className="profile-form resume-section">
        <div className="profile-form-title">
          <span className="dash-icon violet">
            <FileText />
          </span>

          <div>
            <h2>My resume</h2>
            <p>
              Upload your latest resume so recruiters can
              review your qualifications.
            </p>
          </div>
        </div>

        {resumeUrl ? (
          <div className="resume-current">
            <div className="resume-file-icon">
              <FileText size={24} />
            </div>

            <div className="resume-file-details">
              <strong>Resume uploaded</strong>
              <span>
                Your resume is stored securely in Cloudinary.
              </span>
            </div>

            <CheckCircle2
              className="resume-success-icon"
              size={21}
            />

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              <ExternalLink size={16} />
              View resume
            </a>
          </div>
        ) : (
          <div className="resume-empty">
            <FileText size={30} />
            <strong>No resume uploaded yet</strong>
            <span>
              Choose a PDF file to upload your resume.
            </span>
          </div>
        )}

        <div className="resume-upload-area">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            hidden
          />

          <button
            type="button"
            className="button button-secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload size={17} />
            {resumeUrl
              ? "Choose replacement PDF"
              : "Choose PDF"}
          </button>

          {selectedFile && (
            <div className="selected-resume">
              <FileText size={17} />

              <span>{selectedFile.name}</span>

              <button
                type="button"
                onClick={removeSelectedFile}
              >
                Remove
              </button>
            </div>
          )}

          <button
            type="button"
            className="button button-primary"
            onClick={handleResumeUpload}
            disabled={!selectedFile || uploading}
          >
            {uploading ? (
              <>
                <RefreshCw size={17} />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={17} />
                Upload resume
              </>
            )}
          </button>

          <p className="resume-hint">
            PDF format only. Upload your latest resume.
          </p>
        </div>
      </section>
    </main>
  );
}
