import React from 'react'
import './App.css'

function App() {
  const openModule = (port) => {
    window.open(`http://localhost:${port}`, '_blank')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 KodNest Careers</h1>
        <p>Unified Placement Intelligence Platform</p>
      </header>
      
      <main className="main">
        <div className="dashboard">
          <h2>Module Dashboard</h2>
          <p>Select a module to launch:</p>
          
          <div className="module-grid">
            <div className="module-card" onClick={() => openModule(3001)}>
              <div className="module-icon">💼</div>
              <h3>Job Notification Tracker</h3>
              <p>Track and manage job opportunities</p>
              <div className="module-status">Running on port 3001</div>
            </div>
            
            <div className="module-card" onClick={() => openModule(3002)}>
              <div className="module-icon">📚</div>
              <h3>Placement Readiness Platform</h3>
              <p>Prepare for placement success</p>
              <div className="module-status">Running on port 3002</div>
            </div>
            
            <div className="module-card" onClick={() => openModule(3007)}>
              <div className="module-icon">📄</div>
              <h3>AI Resume Builder</h3>
              <p>Create professional resumes with AI</p>
              <div className="module-status">Running on port 3007</div>
            </div>
          </div>
        </div>
        
        <div className="info-section">
          <h3>Platform Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <strong>Gateway:</strong> Port 3000
            </div>
            <div className="info-item">
              <strong>Job Module:</strong> Port 3001
            </div>
            <div className="info-item">
              <strong>Readiness Module:</strong> Port 3002
            </div>
            <div className="info-item">
              <strong>Resume Module:</strong> Port 3007
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
