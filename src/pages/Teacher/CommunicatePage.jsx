import React, { useState } from 'react';
import TeacherSidebar from '../../components/teacher/Sidebar.jsx';
import TopBar from '../../components/student/TopBar.jsx';
import './CommunicatePage.css';

const tabs = [
    { label: 'Thông báo', value: 'notification' },
    { label: 'Hỏi & Đáp', value: 'qa' },
    { label: 'Tin nhắn trực tiếp', value: 'chat' },
];

const CommunicatePage = () => {
    const [activeTab, setActiveTab] = useState('notification');

    return (
        <div className="dashboard-layout">
            <TeacherSidebar />
            <div className="dashboard-main">
                <TopBar />
                <div className="communicate-container">
                    <h1 className="communicate-title">Trung tâm giao tiếp</h1>
                    <div className="communicate-tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.value}
                                className={`communicate-tab${activeTab === tab.value ? ' active' : ''}`}
                                onClick={() => setActiveTab(tab.value)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className="communicate-content">
                        {activeTab === 'notification' && (
                            <div>
                                <h2>Gửi thông báo mới</h2>
                                <div className="form-group">
                                    <label>Chọn khóa học</label>
                                    <select>
                                        <option>Luyện nói như người bản xứ</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Tiêu đề</label>
                                    <input type="text" />
                                </div>
                                <div className="form-group">
                                    <label>Nội dung</label>
                                    <textarea rows={4} />
                                </div>
                                <button className="send-btn">Gửi thông báo</button>
                            </div>
                        )}
                        {activeTab === 'qa' && (
                            <div>
                                <h2>Câu hỏi chưa trả lời</h2>
                                <div className="form-group">
                                    <label>Chọn khóa học</label>
                                    <select>
                                        <option>Luyện nói như người bản xứ</option>
                                    </select>
                                    <span className="badge">6</span>
                                </div>
                                <div className="qa-list">
                                    {[1,2,3,4].map((item, idx) => (
                                        <div className="qa-card" key={idx}>
                                            <span className="dot"></span>
                                            <img src="/src/assets/image/demo2.png" alt="avatar" className="qa-avatar" />
                                            <div className="qa-info">
                                                <div className="qa-name">Hung Thanh Hóa</div>
                                                <div className="qa-lesson">Bài 6</div>
                                                <div className="qa-question">Thưa cô ở phần 1:12 của video phần phát âm e/ê em thấy khá khó hiểu ở chỗ...</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'chat' && (
                            <div>
                                <h2>Lịch sử tin nhắn</h2>
                                <div className="chat-list">
                                    <div className="chat-card active">
                                        <span className="dot"></span>
                                        <img src="/src/assets/image/demo2.png" alt="avatar" className="chat-avatar" />
                                        <div className="chat-info">
                                            <div className="chat-name">Hung Thanh Hóa</div>
                                            <div className="chat-message">em cảm ơn video của cô nhiều ạ</div>
                                        </div>
                                    </div>
                                    <div className="chat-card">
                                        <img src="/src/assets/image/demo2.png" alt="avatar" className="chat-avatar" />
                                        <div className="chat-info">
                                            <div className="chat-name">Hung Nghệ An</div>
                                            <div className="chat-message">Thưa cô ở phần 1:12 của video phần phát âm e/ê em thấy khá khó hiểu ở chỗ...</div>
                                        </div>
                                    </div>
                                    <div className="chat-card">
                                        <img src="/src/assets/image/demo2.png" alt="avatar" className="chat-avatar" />
                                        <div className="chat-info">
                                            <div className="chat-name">Hung Hoàng</div>
                                            <div className="chat-message">Thưa cô ở phần 1:12 của video phần phát âm e/ê em thấy khá khó hiểu ở chỗ...</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-search">
                                    <span className="search-icon">🔍</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommunicatePage;