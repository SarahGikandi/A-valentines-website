import React from 'react';
import { Heart } from 'lucide-react';

const LandingPage = ({ onYes, onNo }) => {
    return (
        <div className="page-container">
            <h1 className="title-large">
                Happy Valentine’s Day <span className="highlight">Peter</span>
            </h1>

            <div className="my-8 animate-pulse">
                <Heart className="w-24 h-24 text-soft-pink mx-auto fill-current" size={96} color="#f8bbd0" fill="#f8bbd0" />
            </div>

            <p className="subtitle">
                Would you like to see your little gift?
            </p>

            <div className="btn-group">
                <button
                    onClick={onYes}
                    className="btn btn-primary"
                >
                    Yes
                </button>
                <button
                    onClick={onNo}
                    className="btn btn-outline"
                >
                    No
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
