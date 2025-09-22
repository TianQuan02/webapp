import React from 'react';
import logo from '../../assets/image/logo.svg';
import userImg from '../../assets/image/userImg.jpg';
import './Sidebar.css';

const TeacherSidebar = () => {
    return (
        <div className="sidebar teacher-sidebar">
            <div className="user-info">
                <div className="avatar-container">
                    <img src={userImg} alt="Teacher Avatar" className="avatar" />
                </div>
                <div className="user-details">
                    <div className="greeting">Xin chào !</div>
                    <div className="username">Mr.Teacher</div>
                </div>
            </div>
            <div className="teacher-nav-links">
                <a href="/teacher-dashboard" className="teacher-nav-link">
                    <span className="icon">🏠</span> Dashboard
                </a>
                <a href="/teacher-courses" className="teacher-nav-link">
                    <span className="icon">📚</span> Courses
                </a>
                <a href="/teacher-communicate" className="teacher-nav-link">
                    <span className="icon">💬</span> Communicate
                </a>
                <a href="/teacher-tools" className="teacher-nav-link">
                    <span className="icon">🛠️</span> Tools
                </a>
                <a href="/teacher-support" className="teacher-nav-link">
                    <span className="icon">💡</span> Support
                </a>
            </div>
            <div className="sidebar-footer-row">
                <a href="/teacher-settings" className="teacher-nav-link">
                    <span className="icon">⚙️</span> Cài đặt
                </a>
                <a href="/logout" className="teacher-nav-link">
                    <span className="icon">🔒</span> Đăng xuất
                </a>
            </div>
        </div>
    );
};

export default TeacherSidebar;