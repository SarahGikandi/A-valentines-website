import React, { useState } from 'react';
import { Mail, Flower2, Music, ArrowLeft } from 'lucide-react';
import LoveLetter from './LoveLetter';
import FlowersPage from './FlowersPage';
import MusicPage from './MusicPage';

const GiftSection = ({ onBack }) => {
    const [activeGift, setActiveGift] = useState(null); // 'letter', 'flowers', 'music'

    if (activeGift === 'letter') {
        
        return <LoveLetter onBack={() => setActiveGift(null)} />;
    }

    if (activeGift === 'flowers') {
        return <FlowersPage onBack={() => setActiveGift(null)} />;
    }

    if (activeGift === 'music') {
        return <MusicPage onBack={() => setActiveGift(null)} />;
    }

    return (
        <div className="page-container">
            <h2 className="title-large">
                These are for you
            </h2>

            <p className="subtitle">
                Click to open
            </p>

            <div className="gift-grid">

                {/* Envelope */}
                <div
                    onClick={() => setActiveGift('letter')}
                    className="gift-item"
                >
                    <div className="gift-icon-wrapper">
                        <Mail size={48} />
                    </div>
                    <span className="gift-label">Letter</span>
                </div>

                {/* Flowers */}
                <div
                    onClick={() => setActiveGift('flowers')}
                    className="gift-item"
                >
                    <div className="gift-icon-wrapper">
                        <Flower2 size={48} />
                    </div>
                    <span className="gift-label">Flowers</span>
                </div>

                {/* Music */}
                <div
                    onClick={() => setActiveGift('music')}
                    className="gift-item"
                >
                    <div className="gift-icon-wrapper">
                        <Music size={48} />
                    </div>
                    <span className="gift-label">Music</span>
                </div>

            </div>

            <button
                onClick={onBack}
                className="btn btn-back"
            >
                <ArrowLeft size={20} /> Start Over
            </button>

        </div>
    );
};

export default GiftSection;
