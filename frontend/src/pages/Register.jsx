import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, Mail, UserRound, BriefcaseBusiness } from "lucide-react";
import toast from "react-hot-toast";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { AuthLayout } from "./Login";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", role: "student" });
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post("/auth/register", form);
      const payload = data.data || data;
      const user = payload.user || payload.profile;
      const token = payload.token || payload.accessToken;
      if (user) {
        login(user, token);
        toast.success("Your account has been created!");
        navigate(form.role === "recruiter" ? "/recruiter" : "/student");
      } else {
        toast.success(data.message || "Account created. Please sign in.");
        navigate("/login");
      }
    } catch (error) { toast.error(getErrorMessage(error, "Unable to create account.")); }
    finally { setBusy(false); }
  };
  return <AuthLayout title="Create your account" subtitle="Start discovering opportunities that fit you" aside="Your potential deserves the right opportunity.">
    <form className="auth-form" onSubmit={submit}>
      <label className="form-label">I am joining as</label><div className="role-choice"><button type="button" className={form.role === "student" ? "selected" : ""} onClick={() => update("role", "student")}><UserRound size={17} /> Student</button><button type="button" className={form.role === "recruiter" ? "selected" : ""} onClick={() => update("role", "recruiter")}><BriefcaseBusiness size={17} /> Recruiter</button></div>
      <label className="form-label">Full name</label><div className="input-wrap"><UserRound size={18} /><input required minLength="2" placeholder="Your full name" value={form.fullName} onChange={e => update("fullName", e.target.value)} /></div>
      <label className="form-label">Email address</label><div className="input-wrap"><Mail size={18} /><input type="email" required placeholder="you@example.com" value={form.email} onChange={e => update("email", e.target.value)} /></div>
      <label className="form-label">Password</label><div className="input-wrap"><LockKeyhole size={18} /><input type="password" required minLength="6" autoComplete="new-password" placeholder="At least 6 characters" value={form.password} onChange={e => update("password", e.target.value)} /></div>
      <button className="button button-primary auth-submit" disabled={busy}>{busy ? "Creating account…" : "Create account"} <ArrowRight size={17} /></button>
    </form>
    <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
  </AuthLayout>;
}
