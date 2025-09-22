import React from 'react';
import './TopBar.css';
import { FaBell, FaEnvelope } from 'react-icons/fa';

const TopBar = ({ sidebarCollapsed }) => {
    return (
        <div className={`topbar ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <div className="page-title">
                <h2>Student Dashboard</h2>
            </div>
            <div className="topbar-actions">
                <div className="notification-icon">
                    <FaBell />
                    <span className="notification-badge">3</span>
                </div>
                <div className="message-icon">
                    <FaEnvelope />
                    <span className="notification-badge">5</span>
                </div>
                <div className="search-bar">
                    <input type="text" placeholder="Search..." />
                </div>
            </div>
        </div>
    );
};

export default TopBar;