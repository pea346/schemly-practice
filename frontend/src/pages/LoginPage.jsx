import { useState } from 'react'
import { Link } from 'react-router-dom'
import './LoginPage.css'

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    setMessage(
      'Authentication is not yet available. This page is currently under development.'
    )
  }

  return (
    <main className="login-page">
      <div className="login-container">
        <Link to="/" className="login-brand">
          Schemly.
        </Link>

        <section className="login-card">
          <span className="login-eyebrow">
            WELCOME TO SCHEMLY
          </span>

          <h1>Welcome back.</h1>

          <p className="login-description">
            Sign in to access your residential projects
            and construction budgeting workspace.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="off"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="off"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit">
              Sign in
            </button>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}
          </form>

          <p className="login-signup">
  Received an account invitation?{' '}
  <Link to="/activate-account">
    Activate account
  </Link>
</p>

          <p className="login-notice">
            Development preview. Use test credentials only.
          </p>
        </section>

        <Link to="/" className="login-back">
          ← Back to homepage
        </Link>
      </div>
    </main>
  )
}

export default LoginPage