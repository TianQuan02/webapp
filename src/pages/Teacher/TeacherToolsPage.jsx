import React from 'react';
import TeacherSidebar from '../../components/teacher/Sidebar.jsx';
import TopBar from '../../components/student/TopBar.jsx';
import './TeacherToolsPage.css';
import { useNavigate } from 'react-router-dom';

const tools = [
    {
        icon: '📝',
        title: 'Quản lý Bài tập',
        desc: 'Tạo, chấm điểm và quản lý tất cả bài tập của các khóa học.',
        link: '/teacher-tools/assignments'
    },
    {
        icon: '❓',
        title: 'Câu đố & Bài kiểm tra',
        desc: 'Tạo, chấm điểm và quản lý tất cả các bài kiểm tra của các khóa học.',
        link: '/teacher-tools/quizzes'
    },
    {
        icon: '📅',
        title: 'Lịch giảng dạy',
        desc: 'Lên lịch các buổi học trực tuyến, webinar và đặt hạn nộp bài tập.',
    },
    {
        icon: '📊',
        title: 'Phân tích & Báo cáo',
        desc: 'Theo dõi tiến độ học viên, tỷ lệ hoàn thành và hiệu suất khóa học.',
    },
    {
        icon: '🎓',
        title: 'Tạo Chứng chỉ',
        desc: 'Thiết kế và tự động cấp chứng chỉ cho học viên khi hoàn thành.',
    },
    {
        icon: '💬',
        title: 'Ngân hàng Câu hỏi',
        desc: 'Tạo kho lưu trữ các câu hỏi để sử dụng trong các bài kiểm tra.',
    },
    {
        icon: '📝',
        title: 'Khảo sát & Phản hồi',
        desc: 'Tạo các bản khảo sát để thu thập phản hồi chi tiết từ học viên.',
    },
];

const TeacherToolsPage = () => {
    const navigate = useNavigate();
    return (
        <div className="dashboard-layout">
            <TeacherSidebar />
            <div className="dashboard-main">
                <TopBar />
                <div className="tools-container">
                    <div className="tools-grid">
                        {tools.map((tool, idx) => (
                            <div
                                className="tool-card"
                                key={idx}
                                onClick={() => tool.link && navigate(tool.link)}
                                style={{ cursor: tool.link ? 'pointer' : 'default' }}
                            >
                                <div className="tool-icon">{tool.icon}</div>
                                <div className="tool-title">{tool.title}</div>
                                <div className="tool-desc">{tool.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherToolsPage;