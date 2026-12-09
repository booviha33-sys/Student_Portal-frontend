import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, BriefcaseBusiness, ChevronDown, LogOut, LayoutDashboard, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = (user?.role || "student").toLowerCase();
  const dashboardPath = role === "admin" ? "/admin" : role === "recruiter" ? "/recruiter" : "/student";

  const signOut = () => {
    logout();
    setMenuOpen(false);
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><BriefcaseBusiness size={20} /></span>
          <span>Career<span className="brand-accent">Bridge</span></span>
        </Link>
        <button className="mobile-toggle icon-button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-content ${open ? "nav-open" : ""}`}>
          <div className="nav-links">
            <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/jobs" onClick={() => setOpen(false)}>Find Jobs</NavLink>
            <a href="/#how-it-works" onClick={() => setOpen(false)}>How it works</a>
          </div>
          <div className="nav-actions">
            {user ? (
              <div className="account-wrap">
                <button className="account-button" onClick={() => setMenuOpen(!menuOpen)}>
                  <span className="avatar">{(user.fullName || user.name || "U").charAt(0).toUpperCase()}</span>
                  <span>{user.fullName || user.name || "My account"}</span><ChevronDown size={16} />
                </button>
                {menuOpen && <div className="account-menu">
                  <Link to={dashboardPath} onClick={() => setMenuOpen(false)}><LayoutDashboard size={16} /> Dashboard</Link>
                  <Link to="/profile" onClick={() => setMenuOpen(false)}><UserRound size={16} /> Profile</Link>
                  <button onClick={signOut}><LogOut size={16} /> Sign out</button>
                </div>}
              </div>
            ) : <>
              <Link className="nav-login" to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link className="button button-primary nav-join" to="/register" onClick={() => setOpen(false)}>Get started</Link>
            </>}
          </div>
        </div>
      </nav>
    </header>
  );
}
