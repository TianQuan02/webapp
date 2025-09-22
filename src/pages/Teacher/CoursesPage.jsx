import React, { useState } from 'react';
import TeacherSidebar from '../../components/teacher/Sidebar.jsx';
import TopBar from '../../components/student/TopBar.jsx';
import './CoursesPage.css';

const initialCourses = [
    {
        id: 1,
        title: 'Luyện nói như người bản xứ',
        status: 'ĐANG HOẠT ĐỘNG',
        img: '/src/assets/image/featureimg.jpeg',
    },
    {
        id: 2,
        title: 'Luyện nói như người bản xứ',
        status: 'CHỜ KIỂM DUYỆT',
        img: '/src/assets/image/featureimg2.jpeg',
    },
    {
        id: 3,
        title: 'Luyện nói như người bản xứ',
        status: 'ĐANG HOẠT ĐỘNG',
        img: '/src/assets/image/featureimg.jpeg',
    },
];

const CoursesPage = () => {
    const [courses, setCourses] = useState(initialCourses);
    const [showCreate, setShowCreate] = useState(false);
    const [createStep, setCreateStep] = useState(1);

    // Dữ liệu mẫu cho tạo khóa học
    const [newCourse, setNewCourse] = useState({
        title: '',
        description: '',
        price: '',
        modules: [
            {
                name: 'Giới thiệu',
                lessons: [
                    'Đơn âm, ngữ âm',
                    'Tài liệu tham khảo',
                    'Kiểm tra kiến thức',
                ],
            },
            {
                name: 'Trường âm',
                lessons: [],
            },
        ],
    });

    // Xử lý chuyển bước tạo khóa học
    const handleNextStep = () => setCreateStep(createStep + 1);
    const handlePrevStep = () => setCreateStep(createStep - 1);

    return (
        <div className="dashboard-layout">
            <TeacherSidebar />
            <div className="dashboard-main">
                <TopBar />
                <div className="courses-container">
                    <div className="courses-header">
                        <h2>Khóa học của tôi</h2>
                        <button className="create-course-btn" onClick={() => { setShowCreate(true); setCreateStep(1); }}>
                            + Tạo khóa học mới
                        </button>
                    </div>
                    {!showCreate && (
                        <div className="courses-grid">
                            {courses.map((course, idx) => (
                                <div className="course-card" key={course.id}>
                                    <img src={course.img} alt="course" className="course-img" />
                                    <div className="course-title">{course.title}</div>
                                    <div className={`course-status ${course.status === 'ĐANG HOẠT ĐỘNG' ? 'active' : 'pending'}`}>
                                        {course.status}
                                    </div>
                                    <div className="course-actions">
                                        <button className="edit-btn">Chỉnh sửa</button>
                                        <button className="preview-btn">Xem trước</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Tạo khóa học mới */}
                    {showCreate && (
                        <div className="create-course-modal">
                            <div className="create-tabs">
                                <button className={createStep === 1 ? 'active' : ''} onClick={() => setCreateStep(1)}>Thông tin khóa học</button>
                                <button className={createStep === 2 ? 'active' : ''} onClick={() => setCreateStep(2)}>Chương trình học</button>
                                <button className={createStep === 3 ? 'active' : ''} onClick={() => setCreateStep(3)}>Học viên & Bài nộp</button>
                            </div>
                            <div className="create-content">
                                {createStep === 1 && (
                                    <div className="course-info-form-centered">
                                        <div className="course-info-fields">
                                            <label>Tiêu đề khóa học</label>
                                            <input
                                                type="text"
                                                value={newCourse.title}
                                                onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                                            />
                                            <label>Mô tả</label>
                                            <textarea
                                                value={newCourse.description}
                                                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                                            />
                                            <label>Giá bán ($)</label>
                                            <input
                                                type="number"
                                                value={newCourse.price}
                                                onChange={e => setNewCourse({ ...newCourse, price: e.target.value })}
                                            />
                                        </div>
                                        <button className="save-btn left" onClick={handleNextStep}>Lưu thay đổi</button>
                                    </div>
                                )}
                                {createStep === 2 && (
                                    <div className="curriculum-form-centered">
                                        <div className="curriculum-title-group">
                                            <label>Tiêu đề khóa học</label>
                                        </div>
                                        <div className="modules-list-centered">
                                            {newCourse.modules.map((mod, idx) => (
                                                <div className="module-card-centered" key={idx}>
                                                    <div className="module-title-centered">Module {idx + 1}: {mod.name}</div>
                                                    <ul className="lesson-list-centered">
                                                        {mod.lessons.map((lesson, lidx) => (
                                                            <li key={lidx}>{lesson}</li>
                                                        ))}
                                                    </ul>
                                                    <button className="add-lesson-btn-centered">+ Thêm bài học</button>
                                                </div>
                                            ))}
                                        </div>
                                        <button className="add-module-btn-centered">+ Thêm module mới</button>
                                        <div className="curriculum-actions">
                                            <button className="save-btn next" onClick={handleNextStep}>Tiếp tục</button>
                                            <button className="back-btn" onClick={handlePrevStep}>Quay lại</button>
                                        </div>
                                    </div>
                                )}
                                {createStep === 3 && (
                                    <div>
                                        <h3>Học viên & Bài nộp</h3>
                                        <div style={{ height: 120, background: '#f5f5f5', borderRadius: 12, marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
                                            (Nội dung sẽ bổ sung sau)
                                        </div>
                                        <button className="back-btn" onClick={handlePrevStep}>Quay lại</button>
                                        <button className="save-btn" onClick={() => setShowCreate(false)}>Hoàn tất</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CoursesPage;