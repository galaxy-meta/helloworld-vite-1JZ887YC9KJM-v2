import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [timestamp, setTimestamp] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const now = new Date()
    setTimestamp(now.toISOString().replace('T', ' ').split('.')[0] + ' UTC')
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className="container">
      <div className={`card ${visible ? 'visible' : ''}`}>
        <h1 className="hero">Hello World</h1>
        <p className="subtitle">Vite + React + TypeScript</p>
        {timestamp && <code className="timestamp">{timestamp}</code>}
      </div>
    </main>
  )
}

export default App
