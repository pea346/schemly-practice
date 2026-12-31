
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './AccountActivationPage.css'

function AccountActivationPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const password = event.currentTarget.elements.password.value
    const confirmPassword =
      event.currentTarget.elements.confirmPassword.value

    if (password !== confirmPassword) {
      setIsError(true)
      setMessage('Passwords do not match. Please try again.')
      return
    }

    setIsError(false)
    setMessage(
      'Account activation is not yet available. This page is currently under development.'
    )

    event.currentTarget.reset()
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  return (
    <main className="activation-page">
      <div className="activation-container">
        <Link to="/" className="activation-brand">
          Schemly.
        </Link>

        <section className="activation-card">
          <span className="activation-eyebrow">
            ACCOUNT ACTIVATION
          </span>

          <h1>Activate your account.</h1>

          <p className="activation-description">
            Set up your password to access your authorized
            Schemly workspace.
          </p>

          <div className="activation-information">
            Accounts must be authorized by your system
            administrator. Public registration is not available.
          </div>

          <form onSubmit={handleSubmit}>
            <div className="activation-field">
              <label htmlFor="activation-email">
                Email address
              </label>

              <input
                id="activation-email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="off"
                required
              />
            </div>

            <div className="activation-field">
              <label htmlFor="activation-password">
                Password
              </label>

              <div className="activation-password-wrapper">
                <input
                  id="activation-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create your password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="activation-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <small className="activation-hint">
                Use at least 8 characters.
              </small>
            </div>

            <div className="activation-field">
              <label htmlFor="activation-confirm-password">
                Confirm password
              </label>

              <div className="activation-password-wrapper">
                <input
                  id="activation-confirm-password"
                  name="confirmPassword"
                  type={
                    showConfirmPassword ? 'text' : 'password'
                  }
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="activation-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirmation password'
                      : 'Show confirmation password'
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="activation-submit"
            >
              Activate account
            </button>

            {message && (
              <p
                className={
                  isError
                    ? 'activation-message activation-error'
                    : 'activation-message'
                }
                role={isError ? 'alert' : 'status'}
              >
                {message}
              </p>
            )}
          </form>

          <p className="activation-login">
            Already activated? <Link to="/login">Sign in</Link>
          </p>

          <p className="activation-notice">
            Development preview. Use test credentials only.
          </p>
        </section>

        <Link to="/" className="activation-back">
          ← Back to homepage
        </Link>
      </div>
    </main>
  )
}

export default AccountActivationPage
