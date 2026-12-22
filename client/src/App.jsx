
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('API connection failed')
        }
        return response.json()
      })
      .then((data) => {
        if (data.status === 'success') {
          setApiStatus('API Connected')
        }
      })
      .catch(() => {
        setApiStatus('API Disconnected')
      })
  }, [])

  return (
    <div>
      <nav>
        <h2>ODD THEORY</h2>
        <span
          style={{
            color: apiStatus === 'API Connected' ? 'green' : 'red'
          }}
        >
          ● {apiStatus}
        </span>
      </nav>

      <main>
        <h1>Welcome to ODD THEORY</h1>
        <p>For the Curious Ones.</p>
      </main>
    </div>
  )
}

export default App
