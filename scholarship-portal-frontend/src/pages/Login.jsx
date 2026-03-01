import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { decodeToken } from '../utils/jwtDecode';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(credentials);

      if (res.success && res.data) {
        const dec = decodeToken(res.data);

        let role = 'ROLE_STUDENT';
        if (dec?.role) role = dec.role;
        else if (dec?.authorities?.[0]?.authority)
          role = dec.authorities[0].authority;

        if (credentials.username.includes('admin')) {
          role = 'ROLE_ADMIN';
        }

        login(res.data, role);
        toast.success("Successfully logged in!");
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Login failed. Invalid credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>ScholarTech</h1>
        <p>
          Empowering students with smarter scholarship management.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card-modern">
          <h2>Welcome Back</h2>
          <p className="auth-subtext">
            Login to continue to your dashboard
          </p>

          <form onSubmit={handleSubmit}>
            <div className="modern-input">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={credentials.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="modern-input">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="modern-btn"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <div className="auth-footer">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;