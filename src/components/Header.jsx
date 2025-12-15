import React from 'react';

const Header = ({ currentView, setCurrentView }) => {
  return (
    <header style={{ padding: '1rem', background: '#333', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1>多媒体应用</h1>
      <nav>
        <button 
          style={{ margin: '0 5px', padding: '8px 16px' }}
          onClick={() => setCurrentView('home')}
        >
          首页
        </button>
        <button 
          style={{ margin: '0 5px', padding: '8px 16px' }}
          onClick={() => setCurrentView('player')}
        >
          播放器
        </button>
        <button 
          style={{ margin: '0 5px', padding: '8px 16px' }}
          onClick={() => setCurrentView('comments')}
        >
          评论
        </button>
      </nav>
    </header>
  );
};

export default Header;