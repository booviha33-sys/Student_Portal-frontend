import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

function readStoredUser() {
  try { return JSON.parse(localStorage.getItem("careerbridge_user") || "null"); }
  catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("careerbridge_token");
    if (!token) return;
    let active = true;
    setLoading(true);
    api.get("/auth/me")
      .then(({ data }) => {
        const current = data.user || data.profile || data.data?.user || data.data || null;
        if (active && current) {
          setUser(current);
          localStorage.setItem("careerbridge_user", JSON.stringify(current));
        }
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem("careerbridge_token");
          localStorage.removeItem("careerbridge_user");
          setUser(null);
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const login = (nextUser, token) => {
    if (token) localStorage.setItem("careerbridge_token", token);
    localStorage.setItem("careerbridge_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("careerbridge_token");
    localStorage.removeItem("careerbridge_user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, logout, isAuthenticated: Boolean(user) }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
