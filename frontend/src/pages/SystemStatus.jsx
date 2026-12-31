import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  checkBackendHealth,
  checkDatabaseHealth,
} from '../services/api'

import '../App.css'

function SystemStatus() {
  const [backend, setBackend] = useState('Checking...')
  const [database, setDatabase] = useState('Checking...')

  useEffect(() => {
    checkBackendHealth()
      .then(() => setBackend('Connected'))
      .catch(() => setBackend('Disconnected'))

    checkDatabaseHealth()
      .then(() => setDatabase('Connected'))
      .catch(() => setDatabase('Disconnected'))
  }, [])

  return (
    <main className="status-page">
      <h1>Schemly</h1>

      <p>
        Predictive Analytics-Driven Construction Cost
        Forecasting and Budgeting System
      </p>

      <h2>Development Environment</h2>

      <div className="status-card">
        <h3>Frontend</h3>
        <p>React + Vite</p>
        <strong className="connected">Connected</strong>
      </div>

      <div className="status-card">
        <h3>Backend</h3>
        <p>FastAPI + Python</p>
        <strong className={backend.toLowerCase()}>
          {backend}
        </strong>
      </div>

      <div className="status-card">
        <h3>Database</h3>
        <p>PostgreSQL</p>
        <strong className={database.toLowerCase()}>
          {database}
        </strong>
      </div>

      <div className="status-navigation">
  <Link to="/" className="status-back-link">
    ← Back to homepage
  </Link>
</div>

<footer>Schemly Development Build v0.1.0</footer>
    </main>
  )
}

export default SystemStatus