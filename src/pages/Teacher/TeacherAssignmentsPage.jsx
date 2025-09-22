import React, { useState } from 'react';
import TeacherSidebar from '../../components/teacher/Sidebar.jsx';
import TopBar from '../../components/student/TopBar.jsx';
import './TeacherToolsPage.css';

const assignments = [
    {
        title: 'Trường âm, đoản âm',
        course: 'Phát âm chuẩn người bản xứ',
        deadline: '30/11/2025'
    },
    {
        title: 'Nguyên âm phụ âm',
        course: 'Phát âm thanh hóa',
        deadline: '11/10/2025'
    }
];

const TeacherAssignmentsPage = () => {
    const [activeTab, setActiveTab] = useState('assignments');
    return (
        <div className="dashboard-layout">
            <TeacherSidebar />
            <div className="dashboard-main">
                <TopBar />
                <div className="tools-container">
                    <div className="tools-tabs">
                        <button className={activeTab === 'assignments' ? 'active' : ''} onClick={() => setActiveTab('assignments')}>Bài tập</button>
                        <button className={activeTab === 'quizzes' ? 'active' : ''} onClick={() => setActiveTab('quizzes')}>Câu đố & Bài kiểm tra</button>
                    </div>
                    {activeTab === 'assignments' && (
                        <div>
                            <div className="tools-header">
                                <span>Quản lý bài tập</span>
                                <button className="tools-create-btn">+ Tạo bài tập mới</button>
                            </div>
                            <table className="tools-table">
                                <thead>
                                    <tr>
                                        <th>Tiêu đề</th>
                                        <th>Khóa học</th>
                                        <th>Hạn nộp</th>
                                        <th>Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {assignments.map((item, idx) => (
                                        <tr key={idx}>
                                            <td>{item.title}</td>
                                            <td>{item.course}</td>
                                            <td>{item.deadline}</td>
                                            <td>
                                                <button className="tools-action-btn">Edit</button>
                                                <button className="tools-action-btn">View</button>
                                                <button className="tools-action-btn">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {activeTab === 'quizzes' && (
                        <TeacherQuizzesPage />
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherAssignmentsPage;

// Quản lý câu đố & bài kiểm tra
function TeacherQuizzesPage() {
    return (
        <div>
            <div className="tools-header">
                <span>Quản lý câu đố & Bài kiểm tra</span>
                <button className="tools-create-btn">+ Tạo câu đố mới</button>
            </div>
            <div className="quiz-list">
                <div className="quiz-card">
                    <div className="quiz-question">Câu hỏi 1: Trường âm là gì</div>
                    <div>
                        <label><input type="radio" name="q1" /> Âm dài hơn âm thường</label><br />
                        <label><input type="radio" name="q1" /> Âm ngắn hơn âm thường</label><br />
                        <label><input type="radio" name="q1" /> Âm dài bằng âm thường</label>
                    </div>
                </div>
                <div className="quiz-card">
                    <div className="quiz-question">Câu hỏi 2: Đoản âm là gì</div>
                    <div>
                        <label><input type="radio" name="q2" /> Âm dài hơn âm thường</label><br />
                        <label><input type="radio" name="q2" /> Âm ngắn hơn âm thường</label><br />
                        <label><input type="radio" name="q2" /> Âm dài bằng âm thường</label>
                    </div>
                </div>
                <button className="tools-create-btn" style={{ marginTop: 12 }}>+ Thêm câu hỏi</button>
            </div>
        </div>
    );
}