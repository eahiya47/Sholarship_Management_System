import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/authService';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'STUDENT' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerUser(formData);
      if (res.success) {
        toast.success("Registration successful! Please login.");
        navigate('/login');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper py-5">
      <div className="auth-card text-center">
        <h2 className="fw-bold mb-4 gradient-text">Create Account</h2>
        <p className="text-muted mb-4">Join our Scholarship Portal today!</p>

        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input
              type="text" className="form-control" id="username" name="username" placeholder="Username"
              value={formData.username} onChange={handleChange} required
            />
            <label htmlFor="username">Username</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="email" className="form-control" id="email" name="email" placeholder="name@example.com"
              value={formData.email} onChange={handleChange} required
            />
            <label htmlFor="email">Email address</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password" className="form-control" id="password" name="password" placeholder="Password"
              value={formData.password} onChange={handleChange} required
            />
            <label htmlFor="password">Password</label>
          </div>

          <div className="form-floating mb-4">
            <select className="form-select" id="role" name="role" value={formData.role} onChange={handleChange}>
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Admin</option>
            </select>
            <label htmlFor="role">Role</label>
          </div>

          <button type="submit" className="btn btn-primary-gradient w-100 py-2 fs-5 mb-3" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="mt-3">
          <span className="text-muted">Already have an account? </span>
          <Link to="/login" className="text-decoration-none fw-semibold">Login Here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;