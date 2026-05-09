import React from 'react';
import musicData from '../data/mymusic.json';

const Music = () => (
  <div className="container">
    <div className="row g-4">
      {musicData.map((item) => (
        <div key={item.id} className="col-md-3">
          <div className="card h-100 border-0 text-center shadow-sm hover-shadow">
            <img 
              src={item.image} 
              className="card-img-top rounded-3 p-2" 
              alt={item.name} 
              style={{aspectRatio: '1/1', objectFit: 'cover'}}
            />
            <div className="card-body">
              <h6 className="card-title fw-bold mb-1">{item.name}</h6>
              <div className="text-warning mb-2">{"★".repeat(item.star)}</div>
              {/* Trình phát nhạc mini cho từng bài */}
              <audio controls className="w-100" style={{height: '30px'}}>
                <source src={item.source} type="audio/mpeg" />
              </audio>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
export default Music;