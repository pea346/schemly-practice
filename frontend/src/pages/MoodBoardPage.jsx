
import { Link } from 'react-router-dom'
import './MoodBoardPage.css'

const colors = [
  { name: 'Background', hex: '#111827' },
  { name: 'Surface', hex: '#1E293B' },
  { name: 'Primary', hex: '#38BDF8' },
  { name: 'Primary Text', hex: '#F8FAFC' },
  { name: 'Secondary Text', hex: '#94A3B8' },
  { name: 'Border', hex: '#334155' },
]

const statuses = [
  { label: 'Success', text: 'Within budget', type: 'success' },
  { label: 'Warning', text: 'Approaching budget limit', type: 'warning' },
  { label: 'Error', text: 'Over budget', type: 'error' },
  { label: 'Information', text: 'Forecast available', type: 'info' },
]

function MoodBoardPage() {
  return (
    <main className="mood-page">
      <div className="mood-container">

        <header className="mood-header">
          <Link to="/" className="mood-brand">
            Schemly.
          </Link>

          <span className="mood-tag">
            Internal design reference
          </span>
        </header>

        <section className="mood-intro">
          <span className="mood-eyebrow">
            VISUAL DESIGN SYSTEM
          </span>

          <h1>Design with consistency.</h1>

          <p>
            Visual standards for Schemly's residential
            construction cost forecasting, budgeting,
            and analytical interfaces.
          </p>

          <div className="mood-notice">
            Development reference only. Colors, typography,
            and logos are provisional and may be refined
            according to the industry partner's branding.
          </div>
        </section>

        <section className="mood-section">
          <h2>01 — Color Palette</h2>
          <p>Core colors used throughout Schemly.</p>

          <div className="mood-color-grid">
            {colors.map((color) => (
              <div className="mood-color-card" key={color.hex}>
                <div
                  className="mood-swatch"
                  style={{ backgroundColor: color.hex }}
                />

                <strong>{color.name}</strong>
                <span>{color.hex}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mood-section">
          <h2>02 — Typography</h2>
          <p>Provisional typography for consistent interfaces.</p>

          <div className="mood-type-card">
            <span className="mood-eyebrow">
              HEADINGS — ARIAL
            </span>

            <h3 className="mood-heading-sample">
              Plan smarter.
            </h3>

            <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p>abcdefghijklmnopqrstuvwxyz 0123456789</p>
          </div>

          <div className="mood-type-card mood-body-sample">
            <span className="mood-eyebrow">
              BODY TEXT — SEGOE UI
            </span>

            <h3>Better insights. Better decisions.</h3>

            <p>
              Make informed budgeting decisions during
              the early stages of residential
              architectural planning.
            </p>

            <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p>abcdefghijklmnopqrstuvwxyz 0123456789</p>
          </div>
        </section>

        <section className="mood-section">
          <h2>03 — Button Variations</h2>
          <p>Standard button styles for future system modules.</p>

          <div className="mood-button-grid">
            <button type="button" className="mood-button mood-primary">
              Primary
            </button>

            <button type="button" className="mood-button mood-secondary">
              Secondary
            </button>

            <button type="button" className="mood-button mood-outlined">
              Outlined
            </button>

            <button type="button" className="mood-button" disabled>
              Disabled
            </button>
          </div>
        </section>

        <section className="mood-section">
          <h2>04 — Logo Variations</h2>
          <p>Provisional Schemly brand marks.</p>

          <div className="mood-logo-grid">
            <div className="mood-logo-item">
              <div className="mood-logo mood-logo-circle">
                S.
              </div>
              <span>Circular format</span>
            </div>

            <div className="mood-logo-item">
              <div className="mood-logo mood-logo-square">
                S.
              </div>
              <span>Square format</span>
            </div>
          </div>
        </section>

        <section className="mood-section">
          <h2>05 — Analytical Card Samples</h2>

          <p>
            Illustrative financial indicators for future
            forecasting and budgeting dashboards.
          </p>

          <div className="mood-analytics-grid">
            <article className="mood-analytics-card">
              <span>Target budget</span>
              <strong>₱3,000,000</strong>
              <small>Client's proposed budget</small>
            </article>

            <article className="mood-analytics-card">
              <span>Forecasted cost</span>
              <strong>₱3,240,000</strong>
              <small>Illustrative construction forecast</small>
            </article>

            <article className="mood-analytics-card">
              <span>Budget shortfall</span>
              <strong className="mood-error-text">
                ₱240,000
              </strong>
              <small className="mood-error-text">
                +8.0% budget variance
              </small>
            </article>
          </div>
        </section>

        <section className="mood-section">
          <h2>06 — Status Indicators</h2>
          <p>Visual feedback for system and budget conditions.</p>

          <div className="mood-status-grid">
            {statuses.map((status) => (
              <div
                key={status.type}
                className={`mood-status mood-status-${status.type}`}
              >
                <strong>{status.label}</strong>
                <span>{status.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mood-section">
          <h2>07 — Form Controls</h2>

          <p>
            Sample inputs for residential project parameters.
          </p>

          <div className="mood-form-card">
            <div className="mood-field">
              <label htmlFor="mood-floor-area">
                Total floor area (sqm)
              </label>

              <input
                id="mood-floor-area"
                type="number"
                min="1"
                defaultValue="120"
              />
            </div>

            <div className="mood-field">
              <label htmlFor="mood-finish">
                Finish quality
              </label>

              <select
                id="mood-finish"
                defaultValue="standard"
              >
                <option value="basic">Basic</option>
                <option value="standard">Standard</option>
                <option value="premium">Premium</option>
              </select>
            </div>

            <div className="mood-field">
              <label htmlFor="mood-budget">
                Target budget (PHP)
              </label>

              <input
                id="mood-budget"
                type="number"
                min="1"
                defaultValue="3000000"
              />
            </div>
          </div>
        </section>

        <div className="mood-disclaimer">
          All financial figures and interface samples are
          illustrative. No actual predictive model,
          database transaction, or budget calculation
          is connected to this page.
        </div>

        <Link to="/" className="mood-back">
          ← Back to homepage
        </Link>

        <div className="mood-footer">
          Schemly — Internal Visual Design Reference v0.1.0
        </div>

      </div>
    </main>
  )
}

export default MoodBoardPage
