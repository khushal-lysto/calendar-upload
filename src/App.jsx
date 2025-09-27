import React, { useState, useEffect } from 'react'
import EventForm from './components/EventForm'
import Login from './components/Login'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  // Check authentication status on app load
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('calendar_upload_auth')
      if (authStatus === 'true') {
        setIsAuthenticated(true)
      }
      setLoading(false)
    }

    checkAuth()
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('calendar_upload_auth')
    localStorage.removeItem('calendar_upload_user')
    setIsAuthenticated(false)
  }

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              border: '4px solid #e5e7eb',
              borderTop: '4px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }}></div>
            <p style={{ color: '#6b7280', margin: 0 }}>Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  // Show main app if authenticated
  return (
    <div>
      <button 
        className="sign-out-btn" 
        onClick={handleLogout}
        title="Sign Out"
      >
        Sign Out
      </button>
      
      <div className="container">
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            color: '#1f2937', 
            marginBottom: '10px',
            fontWeight: '700'
          }}>
            🎮 Gaming Calendar
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Add and manage your gaming events, tournaments, and releases
          </p>
        </header>
        
        <EventForm />
      </div>
    </div>
  )
}

export default App
