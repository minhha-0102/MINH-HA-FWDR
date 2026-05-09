import React from 'react';
import playData from '../data/play.json';

const Playing = () => (
  <div className="container border rounded-4 p-4 mb-5 shadow-sm bg-white">
    <div className="row align-items-center">
      <div className="col-12 mb-3">
        {/* Trình phát nhạc thật sự */}
        <audio controls className="w-100">
    <source src={playData.source} type="audio/mpeg" />
  </audio>
      </div>
      <div className="col-md-4 text-center">
        <h4 className="fw-bold text-primary">
          <span className="text-danger me-2">🎵</span>{playData.name}
        </h4>
      </div>
      <div className="col-md-8">
        <p className="text-muted small p-3 bg-light rounded" style={{whiteSpace: 'pre-line', fontStyle: 'italic'}}>
          {playData.Lyrics}
        </p>
      </div>
    </div>
  </div>
);
export default Playing;