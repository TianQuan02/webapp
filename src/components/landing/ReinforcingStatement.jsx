import React from 'react';
import './ReinforcingStatement.css';

const ReinforcingStatement = ({title, description, image, imageAlt, imageOnLeft = true}) => {
    return (
        <div className={`reinforcing-statement ${imageOnLeft ? 'image-left' : 'image-right'}`}>
            <div className="statement-image-container">
                <img src={image} alt={imageAlt} className="statement-image" />
            </div>
            <div className="statement-content">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default ReinforcingStatement;
