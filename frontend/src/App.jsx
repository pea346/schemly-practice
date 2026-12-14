import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import SystemStatus from './pages/SystemStatus'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {import.meta.env.DEV && (
          <Route
            path="/system-status"
            element={<SystemStatus />}
          />
        )}

        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App