const API_BASE_URL = '/api'

export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE_URL}/health`)

  if (!response.ok) {
    throw new Error('Backend connection failed')
  }

  return response.json()
}

export async function checkDatabaseHealth() {
  const response = await fetch(`${API_BASE_URL}/health/database`)

  if (!response.ok) {
    throw new Error('Database connection failed')
  }

  return response.json()
}