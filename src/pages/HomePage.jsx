// src/pages/HomePage.jsx
import React from 'react';
import Hero from '../components/landing/Hero';
import {Route, Routes} from "react-router-dom";
import ReinforcingStatement from "../components/landing/ReinforcingStatement.jsx";
import LandingNavBar from "../components/landing/LandingNavBar.jsx";
import TestimonialCard from "../components/landing/TestimonialCard.jsx";
import ContactForm from "../components/landing/ContactForm.jsx";
import FeatureCards from "../components/landing/FeatureCards.jsx";

import featureImage1 from '/src/assets/image/featureimg.jpeg'
import featureImage2 from '/src/assets/image/featureimg2.jpeg'
import userImg from '/src/assets/image/userImg.jpg'
const HomePage = () => (
    <div className="page-container">
        <LandingNavBar></LandingNavBar>
        <Hero />
        <ReinforcingStatement
            title={'Head start your journey in Korean with Zero BS '}
            description={'We, as your fellow Korean learner, understand the frustrations of chasing around with Korean without or with too many way to study. With those painful experience in mind, our approach aim toward reduce those boring redundancy and create the effective learning experience'}
            image={featureImage1}
            imageAlt={'feature image 1'}
            imageOnLeft={false}
            >
        </ReinforcingStatement>
        <ReinforcingStatement
            title={'Make sure your knowledge still there'}
            description={'Ever study really hard and then wake up with 40% of your memory about what you learn just gone ? Frustrated isn’t it ?\n' +
                'Here we utilizing a wide range of algorithm and some prediction model to check your performance and decide which knowledge should be practice ASAP to prevent the “memory loss” '}
            image={featureImage2}
            imageAlt={'feature image 2'}
            imageOnLeft={true}
            ></ReinforcingStatement>
        <TestimonialCard
            quote="Yo this app's lit man, back then i'm struggling with remembering those damn Korean words but now with this, i can study on the go"
            name="Mr.McPenguin"
            age="25"
            title="Director"
            company="Antarctica"
            avatarSrc={userImg}
        />
        <ContactForm />
        <FeatureCards />
    </div>
);

export default HomePage;
