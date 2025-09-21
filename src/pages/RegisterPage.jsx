
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterPage.css';
import logo from '../assets/image/logo.svg';

const RegisterPage = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep(2);
    };

    const handleRegister = (e) => {
        e.preventDefault();
        console.log('User registered with role:', role, { fullName, email, password });
        // Add registration logic here
        navigate('/'); // Redirect to home or another page after registration
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="register-container">
            {step === 1 && (
                <div className="role-selection">
                    <div className="logo-container">
                        <img src={logo} alt="Koren-Go Logo" className="register-logo" />
                        <h1 className="logo-text">
                            <span className="logo-text-blue">Koren</span>
                            <span className="logo-text-dash"> - </span>
                            <span className="logo-text-coral">Go</span>
                        </h1>
                    </div>
                    <h2>Select Your Role</h2>
                    <div className="role-buttons">
                        <button onClick={() => handleRoleSelect('Student')} className="role-btn">Student</button>
                        <button onClick={() => handleRoleSelect('Teacher')} className="role-btn">Teacher</button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="register-card">
                    <div className="logo-container">
                        <img src={logo} alt="Koren-Go Logo" className="register-logo" />
                        <h1 className="logo-text">
                            <span className="logo-text-blue">Koren</span>
                            <span className="logo-text-dash"> - </span>
                            <span className="logo-text-coral">Go</span>
                        </h1>
                    </div>
                    <h2>Register as {role}</h2>

                    <form onSubmit={handleRegister}>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Full Name"
                                required
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <input
                                type="email"
                                className="form-input"
                                placeholder="Email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group password-group">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-input"
                                placeholder="Password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {password && (
                                <button
                                    type="button"
                                    className="toggle-password-btn"
                                    onClick={togglePasswordVisibility}
                                >
                                    {showPassword ? "✕" : "✕"}
                                </button>
                            )}
                        </div>

                        <button type="submit" className="register-btn">
                            <span className="register-btn-icon">➜</span>
                            Register
                        </button>
                    </form>

                    <div className="login-prompt">
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RegisterPage;