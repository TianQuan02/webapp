import React from 'react';
import Sidebar from './Sidebar';
import './DashboardLayout.css';

const DashboardLayout = ({ children, userName, userAvatar }) => {
    return (
        <div className="dashboard-layout">
            <Sidebar userName={userName} userAvatar={userAvatar} />
            <div className="main-content">
                {children}
            </div>
        </div>
    );
};

export default DashboardLayout;