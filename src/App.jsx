import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingNavBar from './components/landing/LandingNavBar';
import Hero from './components/landing/Hero';
import './App.css';

import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <LandingNavBar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
