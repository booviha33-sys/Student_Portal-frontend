
import { Navigate, Route, Routes } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";

// Admin Pages
import AdminStudents from "./pages/AdminStudents";
import AdminRecruiters from "./pages/AdminRecruiters";

// Styles
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          {/* =================================
              PUBLIC ROUTES
          ================================= */}

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/jobs" element={<Jobs />} />

          <Route path="/jobs/:id" element={<JobDetails />} />


          {/* =================================
              STUDENT ROUTES
          ================================= */}

          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <Dashboard role="student" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={["student", "recruiter"]}>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <Applications />
              </ProtectedRoute>
            }
          />


          {/* =================================
              RECRUITER ROUTES
          ================================= */}

          <Route
            path="/recruiter"
            element={
              <ProtectedRoute allowedRoles={["recruiter"]}>
                <Dashboard role="recruiter" />
              </ProtectedRoute>
            }
          />


          {/* =================================
              ADMIN ROUTES
          ================================= */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Navigate to="/admin/dashboard" replace />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Dashboard role="admin" />
              </ProtectedRoute>
            }
          />

          {/* Manage Students */}
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminStudents />
              </ProtectedRoute>
            }
          />

          {/* Manage Recruiters */}
          <Route
            path="/admin/recruiters"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminRecruiters />
              </ProtectedRoute>
            }
          />


          {/* =================================
              FALLBACK ROUTE
          ================================= */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
