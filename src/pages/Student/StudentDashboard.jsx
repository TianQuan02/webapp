import React from 'react';
import DashboardLayout from '../../components/student/DashboardLayout.jsx';
import './StudentDashboard.css';

// Import user avatar
import userAvatar from '../../assets/image/userImg.jpg'; // Use the path to your user image

const StudentDashboard = () => {
    // Stats data for the dashboard
    const stats = [
        { id: 1, title: 'Số ngày đã học', value: '00' },
        { id: 2, title: 'Số bài đã luyện', value: '00' },
        { id: 3, title: 'Số từ đã học', value: '00' },
        { id: 4, title: 'Số khóa học', value: '00' },
    ];

    // Progress data
    const progressData = [
        { id: 1, title: 'Số từ cần phải học', value: '00/000' },
        { id: 2, title: 'Độ chính xác luyện thi', value: '00%' },
        { id: 3, title: 'Số đề đã hoàn thành', value: '00/000' },
        { id: 4, title: 'Tiến độ học tập', value: '00%' },
    ];

    return (
        <DashboardLayout userName="Mr.Penguin" userAvatar={userAvatar}>
            <div className="dashboard-container">
                <h1 className="dashboard-title">Student Dashboard</h1>

                {/* Stats section */}
                <div className="stats-grid">
                    {stats.map(stat => (
                        <div key={stat.id} className="stat-card">
                            <h3 className="stat-title">{stat.title}</h3>
                            <p className="stat-value">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Progress section */}
                <div className="progress-grid">
                    {progressData.map(item => (
                        <div key={item.id} className="progress-card">
                            <div className="progress-circle">
                                <svg viewBox="0 0 36 36" className="circular-chart">
                                    <path
                                        className="circle-bg"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="circle"
                                        strokeDasharray="30, 100"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="progress-info">
                                    <span className="progress-value">{item.value}</span>
                                </div>
                            </div>
                            <h3 className="progress-title">{item.title}</h3>
                        </div>
                    ))}
                </div>

                {/* Recent activity section could be added here */}
                <div className="recent-activity">
                    <h2>Recent Activity</h2>
                    {/* Add recent activity items here */}
                    <p>No recent activities found.</p>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default StudentDashboard;