import React from 'react';
import './TestimonialCard.css';

const TestimonialCard = ({quote, name, age, title, company, avatarSrc}) => {
    return (
        <div className="testimonial-card">
            <div className="testimonial-avatar">
                <img src={avatarSrc} alt={`${name}'s profile`} />
            </div>
            <div className="testimonial-content">
                <p className="testimonial-quote">"{quote}"</p>
                <p className="testimonial-author">
                    {name}, {age}, {title} at {company}
                </p>
            </div>
        </div>
    );
};

export default TestimonialCard;
