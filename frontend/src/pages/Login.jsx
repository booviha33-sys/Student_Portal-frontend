
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail
} from "lucide-react";

import toast from "react-hot-toast";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      const { data } = await api.post("/auth/login", form);

      const payload = data.data || data;

      const user = payload.user || payload.profile;
      const token = payload.token || payload.accessToken;

      if (!user) {
        throw new Error(
          "Login succeeded, but the API response did not include a user."
        );
      }

      if (!token) {
        throw new Error(
          "Login response did not include an authentication token."
        );
      }

      // Save the logged-in user's details and token.
      login(user, token);

      toast.success("Welcome back!");

      const role = (user.role || "student").toLowerCase();

      // Select the correct dashboard based on the user's role.
      const dashboardPath =
        role === "admin"
          ? "/admin/dashboard"
          : role === "recruiter"
          ? "/recruiter"
          : "/student";

      // Return to the originally requested page if available.
      const requestedPath = location.state?.from?.pathname;

      const destination = requestedPath || dashboardPath;

      navigate(destination, { replace: true });

    } catch (error) {
      toast.error(
        getErrorMessage(error, "Unable to log in. Please try again.")
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your career journey"
      aside="Your next opportunity could be one sign-in away."
    >
      <form className="auth-form" onSubmit={submit}>
        {/* Email */}
        <label className="form-label" htmlFor="login-email">
          Email address
        </label>

        <div className="input-wrap">
          <Mail size={18} />

          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value
              })
            }
          />
        </div>

        {/* Password */}
        <label className="form-label" htmlFor="login-password">
          Password
        </label>

        <div className="input-wrap">
          <LockKeyhole size={18} />

          <input
            id="login-password"
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {/* Login button */}
        <button
          type="submit"
          className="button button-primary auth-submit"
          disabled={busy}
        >
          {busy ? "Signing in..." : "Sign in"}

          {!busy && <ArrowRight size={17} />}
        </button>
      </form>

      <p className="auth-switch">
        New to CareerBridge?{" "}
        <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export function AuthLayout({
  title,
  subtitle,
  aside,
  children
}) {
  return (
    <main className="auth-page container">
      <section className="auth-aside">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <BriefcaseBusiness size={20} />
          </span>

          <span>
            Career<span className="brand-accent">Bridge</span>
          </span>
        </Link>

        <div>
          <span className="section-eyebrow">
            A BETTER START STARTS HERE
          </span>

          <h1>{aside}</h1>

          <p>
            Discover opportunities, build your profile and keep
            your career moving forward.
          </p>
        </div>

        <span className="auth-aside-foot">
          A platform for ambition.
        </span>
      </section>

      <section className="auth-card">
        <div className="auth-card-heading">
          <span className="section-eyebrow">
            YOUR CAREER SPACE
          </span>

          <h2>{title}</h2>

          <p>{subtitle}</p>
        </div>

        {children}
      </section>
    </main>
  );
}
