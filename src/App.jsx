import React from 'react'
import EventForm from './components/EventForm'

function App() {
  return (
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
  )
}

export default App
