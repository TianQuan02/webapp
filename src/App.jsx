import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Routes>
                    <Route path="/login" element={
                        <div className="login-wrapper">
                            <LoginPage />
                        </div>
                    } />
                    <Route path="/register" element={
                        <div className="login-wrapper">
                            <RegisterPage />
                        </div>
                    } />
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />

                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
