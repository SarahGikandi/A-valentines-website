import React from 'react';
import { HeartCrack } from 'lucide-react';

const HeartbreakPage = ({ onOkay }) => {
    return (
        <div className="page-container">
            <div className="mb-4 animate-pulse">
                <HeartCrack size={128} color="rgba(255,255,255,0.8)" />
            </div>

            <h2 className="title-medium">
                💔
            </h2>

            <p className="subtitle">
                Please? I promise it's worth it.
            </p>

            <button
                onClick={onOkay}
                className="btn btn-primary"
            >
                Okay
            </button>
        </div>
    );
};

export default HeartbreakPage;
