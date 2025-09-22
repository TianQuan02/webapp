import React from 'react';
import Sidebar from '../../components/teacher/Sidebar.jsx';
import TopBar from '../../components/student/TopBar.jsx';
import './TeacherDashboard.css';

const stats = [
    { label: 'Tổng số học viên', value: '1,250', icon: '👥' },
    { label: 'Doanh thu tháng', value: '3.505.000', icon: '💵' },
    { label: 'Khóa học hoạt động', value: '08', icon: '📒' },
    { label: 'Khóa học chờ duyệt', value: '02', icon: '🕑' },
];

const recentActivities = [
    { type: 'BÀI NỘP', color: '#00c853', text: 'D.Florentino đã nộp bài tập "놀다"' },
    { type: 'HỎI ĐÁP', color: '#2979ff', text: 'Xuân phúc đã đặt câu hỏi trong khóa "Tiếng Hàn Trung ..."' },
    { type: 'ĐĂNG KÝ', color: '#ffd600', text: 'Nguyễn Văn Tiến Hưng đã đăng ký khóa học "Tiếng Hàn ..."' },
];

const notifications = [
    { icon: '🔔', text: 'Hệ thống đang tiến hành xác nhận khóa học "Phát âm c..."' },
    { icon: '🎉', text: 'Chúc mừng! Khóa học "Bảng chữ cái Hàn" của bạn đạt...' },
];

const TeacherDashboard = () => {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="dashboard-main">
                <TopBar />
                <div className="teacher-dashboard-content">
                    <div className="stats-row">
                        {stats.map((stat, idx) => (
                            <div className="stat-card" key={idx}>
                                <div className="stat-label">{stat.label}</div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-icon">{stat.icon}</div>
                            </div>
                        ))}
                    </div>
                    <div className="dashboard-bottom-row">
                        <div className="recent-activities">
                            <div className="section-title">Hoạt động gần đây</div>
                            {recentActivities.map((act, idx) => (
                                <div className="activity-row" key={idx}>
                                    <span className="activity-type" style={{ background: act.color }}>{act.type}</span>
                                    <span className="activity-text">{act.text}</span>
                                </div>
                            ))}
                        </div>
                        <div className="notifications">
                            <div className="section-title">Thông báo</div>
                            {notifications.map((noti, idx) => (
                                <div className="notification-row" key={idx}>
                                    <span className="notification-icon">{noti.icon}</span>
                                    <span className="notification-text">{noti.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;