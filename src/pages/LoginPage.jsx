import React, { useState } from 'react';
import './LoginPage.css';
import logo from '../assets/image/logo.svg';
import {useNavigate} from "react-router-dom"; // You'll need to add this logo file

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your login logic here
        console.log('Login attempt with:', { email, password });
        navigate('/dashboard')
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="logo-container">
                    <img src={logo} alt="Koren-Go Logo" className="login-logo" />
                    <h1 className="logo-text">
                        <span className="logo-text-blue">Koren</span>
                        <span className="logo-text-dash"> - </span>
                        <span className="logo-text-coral">Go</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email" className="form-label"></label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group password-group">
                        <label htmlFor="password" className="form-label"></label>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            required
                            className="form-input"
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

                    <div className="forgot-password">
                        <a href="/forgot-password">Forgot Password ?</a>
                    </div>

                    <button type="submit" className="login-btn">
                        <span className="login-btn-icon">➜</span>
                        Login
                    </button>
                </form>

                <div className="signup-prompt">
                    <p>Don't have an account ? <a href="/register">Join Us</a></p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
