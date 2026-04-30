import React from 'react';
import { Music, ArrowDown } from 'lucide-react';

const MusicPage = ({ onBack }) => {
    return (
        <div className="page-container">
            <Music className="mb-6 animate-pulse" size={64} color="#f8bbd0" />

            <h2 className="title-medium">
                Our Song
            </h2>

            <div className="video-container">
                <iframe
                    style={{ width: '100%', height: '100%' }}
                    src="https://www.youtube.com/embed/450p7goxZqg?autoplay=1"
                    title="John Legend - All of Me"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <p className="subtitle" style={{ marginTop: '2rem', fontStyle: 'italic' }}>
                "Cause all of me loves all of you..."
            </p>

            <button
                onClick={onBack}
                className="btn btn-back"
            >
                <ArrowDown size={20} /> Back
            </button>
        </div>
    );
};

export default MusicPage;
