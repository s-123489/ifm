import React, { useState } from 'react'
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Player from "./components/Player.jsx";
import Comments from "./components/Comments.jsx";
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home />
      case 'player':
        return <Player />
      case 'comments':
        return <Comments />
      default:
        return <Home />
    }
  }

  return (
    <div className="App">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App