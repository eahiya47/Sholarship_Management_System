import React, { useContext } from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    FaHome,
    FaGraduationCap,
    FaUser,
    FaClipboardList,
    FaBell,
    FaSignOutAlt,
    FaTasks
} from 'react-icons/fa';

const Sidebar = () => {
    const { role, logout } = useContext(AuthContext);

    const isAdmin = role === 'ROLE_ADMIN' || role === 'ADMIN';

    const CustomNavLink = ({ to, icon, label }) => (
        <Nav.Item className="mb-1">
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `sidebar-link d-flex align-items-center ${isActive ? 'active-link' : ''}`
                }
            >
                <span className="sidebar-icon">{icon}</span>
                <span className="sidebar-label">{label}</span>
            </NavLink>
        </Nav.Item>
    );

    return (
        <div className="custom-sidebar">
            {/* Brand */}
            <div className="sidebar-brand">
                <div className="brand-dot"></div>
                <span>ScholarTech</span>
            </div>

            <Nav className="flex-column sidebar-nav">
                <CustomNavLink to="/dashboard" icon={<FaHome />} label="Dashboard" />

                {!isAdmin ? (
                    <>
                        <CustomNavLink to="/profile" icon={<FaUser />} label="My Profile" />
                        <CustomNavLink to="/scholarships" icon={<FaGraduationCap />} label="Scholarships" />
                        <CustomNavLink to="/scholarships/eligible" icon={<FaClipboardList />} label="Eligible Scholarships" />
                        <CustomNavLink to="/applications/my" icon={<FaTasks />} label="My Applications" />
                    </>
                ) : (
                    <>
                        <CustomNavLink to="/admin/scholarships" icon={<FaGraduationCap />} label="Manage Scholarships" />
                        <CustomNavLink to="/admin/applications" icon={<FaTasks />} label="Manage Applications" />
                    </>
                )}

                <CustomNavLink to="/notifications" icon={<FaBell />} label="Notifications" />
            </Nav>

            <div className="sidebar-footer">
                <button onClick={logout} className="logout-btn">
                    <FaSignOutAlt className="me-2" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;