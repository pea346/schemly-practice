
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import AccountActivationPage from './pages/AccountActivationPage'
import MoodBoardPage from './pages/MoodBoardPage'
import RoadmapPage from './pages/RoadmapPage'
import SystemStatus from './pages/SystemStatus'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/activate-account"
          element={<AccountActivationPage />}
        />

        {import.meta.env.DEV && (
          <>
            <Route
              path="/system-status"
              element={<SystemStatus />}
            />

            <Route
              path="/mood-board"
              element={<MoodBoardPage />}
            />

            <Route
              path="/roadmap"
              element={<RoadmapPage />}
            />
          </>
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
