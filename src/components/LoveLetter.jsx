import React from 'react';
import { Mail, ArrowDown } from 'lucide-react';

const LoveLetter = ({ onBack }) => {
    return (
        <div className="page-container">
            <div className="glass-card">
                <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', background: 'white', padding: '10px', borderRadius: '50%' }}>
                    <Mail size={40} color="#ff4d6d" />
                </div>

                <h2 className="title-medium" style={{ color: '#d32f2f', fontSize: '2.5rem', marginTop: '1rem' }}>A Valentine's note,</h2>

                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    "Valentine’s day feels like the perfect moment to speak love out loud, so i want to speak from my heart, simply and honestly. Loving you has never felt like something forced to me, it has always felt natural, like a feeling that quietly finds its way back no matter how much i try to silence it. There is something about you that makes my heart soften, something that makes your name feel like home when it crosses my mind."
                </p>

                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.6' }}>
                    "I don't expect perfection from love, grand gestures or constant attention. I long for something gentle and real, the comfort of knowing we are present in each other's lives and the warmth of small moments that remind us we matter to each other. You are someone i deeply care about about, someone whose presence touches parts of my heart I rarely show. Even simple converstions means more to me than I sometimes know how to explain. "
                </p>
                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.6' }}>
                    "This Valentine's I don't want to place expectations or pressure on us. I just want to be honest, I care about you, I value you and I appreciate the space you hold in my life. If love is made of small moments, quiet, understanding and choosing each other in simple ways, then that is the kind of love I hope we continue to grow. Something soft, patient and sincere. I love you Peter. HAPPY VALENTINE'S DAY. "
                </p>

                <p style={{ textAlign: 'right', fontWeight: 'bold', color: '#d32f2f', fontFamily: 'Great Vibes, cursive', fontSize: '2rem' }}>
                    - 1818 Forever 💓💓
                </p>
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

export default LoveLetter;
