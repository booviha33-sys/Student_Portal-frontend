
import { Navigate, Route, Routes } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

// Common Pages
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";

// Admin Pages
import AdminStudents from "./pages/AdminStudents";
import AdminRecruiters from "./pages/AdminRecruiters";

// Recruiter Pages
import RecruiterJobs from "./pages/RecruiterJobs";
import RecruiterApplicants from "./pages/RecruiterApplicants";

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

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          <Route
            path="/jobs/:id"
            element={<JobDetails />}
          />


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

          {/* Recruiter Dashboard */}
          <Route
            path="/recruiter"
            element={
              <ProtectedRoute allowedRoles={["recruiter"]}>
                <Dashboard role="recruiter" />
              </ProtectedRoute>
            }
          />

          {/* Manage Opportunities */}
          <Route
            path="/recruiter/jobs"
            element={
              <ProtectedRoute allowedRoles={["recruiter"]}>
                <RecruiterJobs />
              </ProtectedRoute>
            }
          />

          {/* View Applicants for a Specific Job */}
          <Route
            path="/recruiter/jobs/:jobId/applicants"
            element={
              <ProtectedRoute allowedRoles={["recruiter"]}>
                <RecruiterApplicants />
              </ProtectedRoute>
            }
          />

          {/* View Applicants */}
          <Route
            path="/recruiter/applicants"
            element={
              <ProtectedRoute allowedRoles={["recruiter"]}>
                <RecruiterApplicants />
              </ProtectedRoute>
            }
          />


          {/* =================================
              ADMIN ROUTES
          ================================= */}

          {/* Admin Root Redirect */}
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
