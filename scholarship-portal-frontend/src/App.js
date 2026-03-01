import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

// Layout components
import CustomNavbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Route wrappers
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import StudentRoute from './components/StudentRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Scholarships from './pages/Scholarships';
import EligibleScholarships from './pages/EligibleScholarships';
import MyApplications from './pages/MyApplications';
import ApplicationsManagement from './pages/ApplicationsManagement';
import Notifications from './pages/Notifications';
import NotFound from './pages/NotFound';

// Custom Hook to manage Sidebar Layout wrapper cleanly
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

const Layout = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) return children;

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <CustomNavbar />
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar theme="colored" />
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />

            {/* Student Routes */}
            <Route path="/profile" element={<StudentRoute><Profile /></StudentRoute>} />
            <Route path="/scholarships" element={<StudentRoute><Scholarships /></StudentRoute>} />
            <Route path="/scholarships/eligible" element={<StudentRoute><EligibleScholarships /></StudentRoute>} />
            <Route path="/applications/my" element={<StudentRoute><MyApplications /></StudentRoute>} />

            {/* Admin Routes */}
            <Route path="/admin/scholarships" element={<AdminRoute><Scholarships isAdminView={true} /></AdminRoute>} />
            <Route path="/admin/applications" element={<AdminRoute><ApplicationsManagement /></AdminRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;