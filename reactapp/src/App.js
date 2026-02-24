import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import Navbar from './components/Navbar';
import StudentForm from './components/StudentForm';
import ScholarshipList from './components/ScholarshipList';
import ScholarshipDetail from './components/ScholarshipDetail';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import ApplicationDetail from './components/ApplicationDetail';
import ScholarshipCreationForm from './components/ScholarshipCreationForm';
import AdminLogin from './components/AdminLogin';
import ApproverLogin from "./components/ApproverLogin";
import './App.css';

// ✅ Home wrapped with background class
const Home = () => (
  <div className="page-container home-page">
    <div className="home-card">
      <h1>🎓 Scholarship Management System</h1>
      <p className="subtitle">
        Apply for scholarships, manage your applications, and shape your future.
      </p>
      <div className="home-actions">
        <a href="/students/register" className="btn-home">Get Started</a>
        <a href="/scholarships" className="btn-home secondary">View Scholarships</a>
      </div>
    </div>
  </div>
);

// ✅ Protected Routes
const AdminRoute = ({ children }) => {
  return localStorage.getItem("isAdmin") === "true" ? children : <Navigate to="/admin/login" />;
};

const ApproverRoute = ({ children }) => {
  return localStorage.getItem("isApprover") === "true" ? children : <Navigate to="/approver" />;
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students/register" element={<StudentForm />} />
        <Route path="/scholarships" element={<ScholarshipList />} />
        <Route path="/scholarships/:id" element={<ScholarshipDetail />} />
        <Route path="/applications" element={<ApplicationList />} />
        <Route path="/applications/new" element={<ApplicationForm />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />

        {/* Approver login + protected route */}
        <Route path="/approver" element={<ApproverLogin />} />
        <Route
          path="/approver/dashboard"
          element={
            <ApproverRoute>
              <ApplicationList />
            </ApproverRoute>
          }
        />

        {/* Admin login + protected route */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/create-scholarship"
          element={
            <AdminRoute>
              <ScholarshipCreationForm />
            </AdminRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
