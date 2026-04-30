import React from 'react';
import { Flower2, ArrowDown, Heart } from 'lucide-react';

const FlowersPage = ({ onBack }) => {
    return (
        <div className="page-container">
            <h2 className="title-medium">
                &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; A Bouquet I saved for you. Each petal a Thought 😁😍. 
            </h2>

            <div className="flower-layout">

                {/* Left Notes */}
                <div className="notes-column" style={{ textAlign: 'right' }}>
                    <div className="note-card">
                        <p className="italic">"I don't always say what i feel, but my silence has been full of you ."</p>
                    </div>
                    <div className="note-card">
                        <p className="italic">"Loving you feels like warmth I didn't know I needed until it found me."</p>
                    </div>
                    <div className="note-card">
                        <p className="italic">"I never searched for someone like like you, yet my heart recognized you immediately."</p>
                    </div>
                </div>

                {/* Center Flower */}
                <div className="flower-center animate-spin-slow">
                    <Flower2 size={250} color="#f8bbd0" strokeWidth={1} />
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                        <Heart size={64} color="#d32f2f" fill="#d32f2f" className="animate-pulse" />
                    </div>
                </div>

                {/* Right Notes */}
                <div className="notes-column" style={{ textAlign: 'left' }}>
                    <div className="note-card">
                        <p className="italic">"My heart chose you in ways i never planned, and somehow i'm grateful it did."</p>
                    </div>
                    <div className="note-card">
                        <p className="italic">"You are the kind of presence that doesn't demand space, yet somehow fills it."</p>
                    </div>
                    <div className="note-card">
                        <p className="italic">"You may never fully realize how much light your presence adds to my life."</p>
                    </div>
                </div>

            </div>

            <button
                onClick={onBack}
                className="btn btn-back"
            >
                <ArrowDown size={20} /> Back
            </button>
        </div>
    );
};

export default FlowersPage;
