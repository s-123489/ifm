import React, { useState } from 'react';

const Player = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>媒体播放器</h2>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
        <p>播放器界面</p>
        <button 
          style={{ padding: '10px 20px', fontSize: '16px', marginTop: '1rem' }}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
        </button>
      </div>
    </div>
  );
};

export default Player;