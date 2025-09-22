import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

// Import icons
import {
    FaHome,
    FaBook,
    FaGraduationCap,
    FaFileAlt,
    FaQuestionCircle,
    FaCog,
    FaSignOutAlt,
    FaChevronLeft,
    FaChevronRight
} from 'react-icons/fa';

const Sidebar = ({ onToggle }) => {
    const [collapsed, setCollapsed] = useState(false);

    const handleToggle = () => {
        setCollapsed(!collapsed);
        if (onToggle) onToggle(!collapsed);
    };

    return (
        <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="user-info">
                <div className="avatar-container">
                    <img src="/src/assets/image/userImg.jpg" alt="User" className="avatar" />
                </div>
                {!collapsed && (
                    <div className="user-details">
                        <p className="greeting">Xin chào!</p>
                        <h3 className="username">Mr.Penguin</h3>
                    </div>
                )}
            </div>

            <div className="student-nav-links">
                <NavLink to="/student/home" className={({isActive}) => isActive ? 'student-nav-link active' : 'student-nav-link'}>
                    <FaHome className="icon" />
                    {!collapsed && <span>Home</span>}
                </NavLink>

                <NavLink to="/vocabulary" className={({isActive}) => isActive ? 'student-nav-link active' : 'student-nav-link'}>
                    <FaBook className="icon" />
                    {!collapsed && <span>Vocabulary</span>}
                </NavLink>

                <NavLink to="/courses" className={({isActive}) => isActive ? 'student-nav-link active' : 'student-nav-link'}>
                    <FaGraduationCap className="icon" />
                    {!collapsed && <span>Courses</span>}
                </NavLink>

                <NavLink to="/mock-test" className={({isActive}) => isActive ? 'student-nav-link active' : 'student-nav-link'}>
                    <FaFileAlt className="icon" />
                    {!collapsed && <span>Mock Test</span>}
                </NavLink>

                <NavLink to="/support" className={({isActive}) => isActive ? 'student-nav-link active' : 'student-nav-link'}>
                    <FaQuestionCircle className="icon" />
                    {!collapsed && <span>Support</span>}
                </NavLink>
            </div>

            <div className="sidebar-footer">
                <div className="bottom-actions">
                    <button className="action-btn">
                        <FaCog className="icon" />
                        {!collapsed && <span>Settings</span>}
                    </button>

                    <button className="action-btn logout-btn">
                        <FaSignOutAlt className="icon" />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>

                <button className="collapse-btn" onClick={handleToggle}>
                    {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;