
import { Link } from 'react-router-dom'
import './RoadmapPage.css'

const roles = [
  {
    name: 'Administrator',
    description: 'Manages authorized accounts and system data.',
    features: [
      'Create architect and client accounts',
      'Assign user roles and access permissions',
      'Manage account status',
      'Manage historical construction records',
      'Maintain material and cost references',
      'Manage predictive model versions',
    ],
  },
  {
    name: 'Architect',
    description: 'Primary user of the forecasting and budgeting system.',
    features: [
      'Create and manage residential projects',
      'Enter architectural project parameters',
      'Generate construction cost forecasts',
      'Analyze budget variance',
      'Create and compare design revisions',
      'Perform what-if analysis',
      'View cost benchmarks and generate reports',
      'Request client accounts from the administrator',
    ],
  },
  {
    name: 'Client',
    description: 'Authorized user with restricted viewing permissions.',
    features: [
      'View assigned residential projects',
      'View authorized construction cost forecasts',
      'View shared budget analysis results',
      'View shared design comparisons and reports',
      'No project editing or administrative permissions',
    ],
  },
]

const modules = [
  {
    name: 'Account Management',
    description:
      'Administrator-managed account creation, secure activation, authentication, and role-based access control.',
  },
  {
    name: 'Overview Dashboard',
    description:
      'Project summaries, forecasting results, and budgeting insights based on user permissions.',
  },
  {
    name: 'Project Management',
    description:
      'Create, view, update, and manage residential construction projects.',
  },
  {
    name: 'Project Parameters',
    description:
      'Record floor area, storeys, location, construction specifications, and other relevant design parameters.',
  },
  {
    name: 'Materials and Cost References',
    description:
      'Maintain construction material references, dated unit prices, and available labor cost information.',
  },
  {
    name: 'Historical Data Management',
    description:
      'Manage documented historical residential construction records for predictive analytics.',
  },
  {
    name: 'Cost Forecasting',
    description:
      'Generate early-stage construction cost predictions using a trained regression model.',
  },
  {
    name: 'Budget Analysis',
    description:
      'Compare forecasted construction costs against the client’s target budget and present supported cost breakdowns.',
  },
  {
    name: 'What-if Analysis',
    description:
      'Evaluate alternative project parameters and compare the cost implications of saved design revisions.',
  },
  {
    name: 'Cost Benchmarking',
    description:
      'Compare proposed construction costs against relevant historical benchmarks and cost tiers.',
  },
  {
    name: 'Report Generation',
    description:
      'Produce construction cost forecasting and budgeting summaries for architectural consultations.',
  },
]

const crudFunctionalities = [
  {
    name: 'User Account Management',
    role: 'Administrator',
    description:
      'Manage authorized architect and client accounts through administrator-controlled account provisioning.',
    operations: [
      'Create — Register authorized architect and client accounts.',
      'Read — View account details, assigned roles, and account status.',
      'Update — Modify authorized account information, roles, and permissions.',
      'Delete — Deactivate accounts while preserving associated records.',
    ],
  },
  {
    name: 'Residential Project Management',
    role: 'Architect',
    description:
      'Manage residential construction projects and their associated architectural parameters.',
    operations: [
      'Create — Register new residential projects and initial parameters.',
      'Read — View authorized project records and specifications.',
      'Update — Modify project information and design parameters.',
      'Delete — Archive projects while preserving relevant historical records.',
    ],
  },
  {
    name: 'Historical Construction Data Management',
    role: 'Administrator',
    description:
      'Maintain documented historical construction records for future forecasting and benchmarking.',
    operations: [
      'Create — Add validated historical construction records.',
      'Read — View and retrieve historical project and cost information.',
      'Update — Correct or update validated historical records.',
      'Delete — Archive invalid or obsolete records while preserving data integrity.',
    ],
  },
]

const analytics = [
  {
    name: 'Multiple Linear Regression',
    purpose: 'Baseline predictive regression model.',
  },
  {
    name: 'Random Forest Regression',
    purpose: 'Evaluate nonlinear construction cost relationships.',
  },
  {
    name: 'Gradient Boosting Regression',
    purpose: 'Alternative predictive model for comparative evaluation.',
  },
  {
    name: 'Floor-area Benchmarking',
    purpose: 'Traditional construction cost per square meter comparison.',
  },
  {
    name: 'K-Means Clustering',
    purpose: 'Identify historical construction cost tiers.',
  },
  {
    name: 'Budget Variance Analysis',
    purpose: 'Identify budget shortfalls and remaining budget.',
  },
  {
    name: 'What-if Analysis',
    purpose: 'Evaluate cost changes across alternative design parameters.',
  },
]

const milestones = [
  {
    name: 'Lecture 1 — Frontend Foundation',
    description:
      'Development environment, landing page, login interface, account activation, design reference, roadmap, reusable components, shared design tokens, and proposed CRUD functionalities.',
    status: 'Completed',
    type: 'completed',
  },
  {
    name: 'Lecture 2 — Database Management',
    description:
      'PostgreSQL schema, ERD relationships, migrations, constraints, and development seed records.',
    status: 'Upcoming',
    type: 'planned',
  },
  {
    name: 'Lecture 3 — CRUD Operations',
    description:
      'Database-backed functionality, API endpoints, record management, authentication, and access control development.',
    status: 'Upcoming',
    type: 'planned',
  },
  {
    name: 'Predictive Analytics Development',
    description:
      'Historical data preprocessing, regression model training, clustering, benchmarking, and model evaluation.',
    status: 'Data dependent',
    type: 'warning',
  },
  {
    name: 'System Integration',
    description:
      'Integrate forecasting, budgeting, design comparisons, analytical dashboards, and reports.',
    status: 'Planned',
    type: 'planned',
  },
  {
    name: 'Testing and Deployment',
    description:
      'Functional testing, security testing, predictive model evaluation, software quality assessment, and deployment.',
    status: 'Planned',
    type: 'planned',
  },
]

const implemented = [
  'Docker-based development environment',
  'React and Vite frontend foundation',
  'FastAPI backend foundation',
  'PostgreSQL connectivity',
  'Landing page and navigation',
  'Login interface and frontend validation',
  'Account activation interface and frontend validation',
  'Internal system status page',
  'Internal mood board page',
  'Internal system development roadmap',
  'Reusable frontend components',
  'Centralized visual design tokens',
  'Three proposed CRUD functionalities documented',
  'Browser title and default favicon cleanup',
]

function RoadmapPage() {
  return (
    <main className="roadmap-page">
      <div className="roadmap-container">
        <header className="roadmap-header">
          <Link to="/" className="roadmap-brand">
            Schemly.
          </Link>

          <span className="roadmap-tag">
            Internal development reference
          </span>
        </header>

        <section className="roadmap-intro">
          <span className="roadmap-eyebrow">
            SYSTEM DEVELOPMENT ROADMAP
          </span>

          <h1>From planning to prediction.</h1>

          <p>
            Development direction for Schemly's predictive
            analytics-driven construction cost forecasting
            and budgeting system.
          </p>

          <div className="roadmap-notice">
            This roadmap is an internal development reference
            based on the established capstone scope, entity
            relationship diagram, and proposed mentor
            recommendations. Planned functionalities remain
            subject to requirements validation.
          </div>
        </section>

        <section className="roadmap-section">
          <h2>01 — System Purpose</h2>

          <p>
            Schemly is a decision-support system designed to
            assist architects during the schematic design
            phase of residential construction projects.
          </p>

          <div className="roadmap-card">
            <h3>Core development direction</h3>

            <ul className="roadmap-list">
              <li>Structured architectural project parameters</li>
              <li>Early-stage construction cost forecasting</li>
              <li>Data-driven budgeting and cost comparisons</li>
              <li>Alternative design evaluation</li>
              <li>Historical construction cost benchmarking</li>
              <li>Architectural consultation reports</li>
            </ul>

            <p>
              The system does not automatically interpret
              schematic floor plans or replace professional
              architectural judgment.
            </p>
          </div>
        </section>

        <section className="roadmap-section">
          <h2>02 — User Roles and Permissions</h2>

          <p>
            Proposed role-based functionalities, including
            the mentor's recommendations for administrator
            and client access.
          </p>

          <div className="roadmap-role-grid">
            {roles.map((role) => (
              <article
                key={role.name}
                className="roadmap-card"
              >
                <span className="roadmap-label">
                  PROPOSED ROLE
                </span>

                <h3>{role.name}</h3>

                <p>{role.description}</p>

                <ul className="roadmap-list">
                  {role.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="roadmap-section">
          <h2>03 — Account Creation and Activation</h2>

          <p>
            Administrator-managed account provisioning
            replaces public self-registration.
          </p>

          <div className="roadmap-module-grid">
            <article className="roadmap-card">
              <h3>Architect account</h3>

              <ol className="roadmap-list">
                <li>
                  Architect provides an email address during
                  the company's hiring process.
                </li>
                <li>
                  Administrator creates an authorized
                  architect account upon hiring.
                </li>
                <li>
                  Architect receives a secure account
                  activation invitation.
                </li>
                <li>
                  Architect verifies the invitation and
                  establishes a password.
                </li>
                <li>
                  Architect signs in with assigned permissions.
                </li>
              </ol>
            </article>

            <article className="roadmap-card">
              <h3>Client account</h3>

              <ol className="roadmap-list">
                <li>
                  Architect requests a client account and
                  provides the client's authorized email address.
                </li>
                <li>
                  Administrator reviews the request and
                  creates a restricted client account.
                </li>
                <li>
                  Client receives a secure activation invitation.
                </li>
                <li>
                  Client verifies the invitation and
                  establishes a password.
                </li>
                <li>
                  Client signs in to view assigned project
                  information only.
                </li>
              </ol>
            </article>
          </div>

          <div className="roadmap-notice">
            Account requests and invitation notifications
            may be handled externally. Account authorization,
            secure invitation verification, password hashing,
            and permission enforcement must be handled by
            the system.
          </div>
        </section>

        <section className="roadmap-section">
          <h2>04 — Planned System Modules</h2>

          <p>
            Core functionalities intended for subsequent
            Schemly development phases.
          </p>

          <div className="roadmap-module-grid">
            {modules.map((module, index) => (
              <article
                key={module.name}
                className="roadmap-card"
              >
                <div className="roadmap-card-header">
                  <span className="roadmap-label">
                    MODULE {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="roadmap-status planned">
                    Planned
                  </span>
                </div>

                <h3>{module.name}</h3>

                <p>{module.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="roadmap-section">
          <h2>04.1 — Proposed CRUD Functionalities</h2>

          <p>
            Three proposed record management functionalities
            for subsequent database and API development.
          </p>

          <div className="roadmap-crud-grid">
            {crudFunctionalities.map((functionality, index) => (
              <article
                key={functionality.name}
                className="roadmap-card"
              >
                <div className="roadmap-card-header">
                  <span className="roadmap-label">
                    CRUD {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="roadmap-status planned">
                    Proposed
                  </span>
                </div>

                <h3>{functionality.name}</h3>

                <p>
                  <strong>Authorized role:</strong> {functionality.role}
                </p>

                <p>{functionality.description}</p>

                <ul className="roadmap-list">
                  {functionality.operations.map((operation) => (
                    <li key={operation}>{operation}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="roadmap-notice">
            These CRUD functionalities are proposed for future
            implementation. Database relationships, access
            permissions, validation rules, and record archival
            policies will be established during subsequent
            development phases.
          </div>
        </section>

        <section className="roadmap-section">
          <h2>05 — Predictive Analytics Components</h2>

          <p>
            Planned analytical methods for construction
            cost prediction and budgeting support.
          </p>

          <div className="roadmap-table-wrapper">
            <table className="roadmap-table">
              <thead>
                <tr>
                  <th scope="col">Analytical method</th>
                  <th scope="col">Intended application</th>
                </tr>
              </thead>

              <tbody>
                {analytics.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>{item.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="roadmap-notice">
            Predictive model selection will depend on
            historical data suitability and comparative
            model evaluation. No trained predictive model
            is connected to this development reference.
          </div>
        </section>

        <section className="roadmap-section">
          <h2>06 — Historical Data Requirements</h2>

          <p>
            Data gathering should continue alongside
            frontend and database development.
          </p>

          <div className="roadmap-role-grid">
            <article className="roadmap-card">
              <span className="roadmap-label">
                ESSENTIAL
              </span>

              <h3>Historical residential projects</h3>

              <p>
                Documented project specifications, cost
                reference dates, locations, construction
                cost scope, and actual costs or clearly
                identified professional estimates.
              </p>
            </article>

            <article className="roadmap-card">
              <span className="roadmap-label">
                HIGH PRIORITY
              </span>

              <h3>Historical cost breakdowns</h3>

              <p>
                Project-level construction cost categories
                and documented amounts for supported
                budget allocation and cost analysis.
              </p>
            </article>

            <article className="roadmap-card">
              <span className="roadmap-label">
                SUPPORTING
              </span>

              <h3>Historical material prices</h3>

              <p>
                Dated construction material prices,
                measurement units, locations, sources,
                and available labor rate references.
              </p>
            </article>
          </div>

          <div className="roadmap-notice">
            Historical datasets may be provided in Excel
            or CSV format. Architects will use structured
            online forms when generating forecasts for
            new residential projects.
          </div>
        </section>

        <section className="roadmap-section">
          <h2>07 — Industry Partner Branding</h2>

          <p>
            Proposed refinements following the mentor's
            recommendations.
          </p>

          <div className="roadmap-card">
            <ul className="roadmap-list">
              <li>
                Incorporate approved company colors and logos.
              </li>
              <li>
                Present authorized samples of past projects.
              </li>
              <li>
                Describe Schemly's services and the industry
                partner's architectural services.
              </li>
              <li>
                Provide approved information about the
                industry partner and company.
              </li>
            </ul>

            <p>
              Branding and company content remain pending
              official assets, information, and approval
              from the industry partner.
            </p>
          </div>
        </section>

        <section className="roadmap-section">
          <h2>08 — Development Milestones</h2>

          <p>
            The IT0047 lecture sequence serves as a
            development guide adapted to Schemly's
            technology stack and capstone requirements.
          </p>

          <div className="roadmap-milestones">
            {milestones.map((milestone, index) => (
              <article
                key={milestone.name}
                className="roadmap-milestone"
              >
                <span className="roadmap-step-number">
                  {index + 1}
                </span>

                <div className="roadmap-milestone-content">
                  <div className="roadmap-card-header">
                    <h3>{milestone.name}</h3>

                    <span
                      className={`roadmap-status ${milestone.type}`}
                    >
                      {milestone.status}
                    </span>
                  </div>

                  <p>{milestone.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="roadmap-section">
          <h2>09 — Current Implementation Status</h2>

          <p>
            Established development foundations and functionality
            planning for Lecture 1 — Frontend Foundation.
          </p>

          <div className="roadmap-card">
            <ul className="roadmap-completed-list">
              {implemented.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="roadmap-notice">
            Login and account activation currently support
            frontend interfaces and validation only.
            Database-backed authentication, role-based
            authorization, project CRUD, and predictive
            analytics are not yet implemented.
          </div>
        </section>

        <div className="roadmap-disclaimer">
          This roadmap documents established development
          foundations and planned system functionalities.
          Three proposed CRUD functionalities have been
          documented for subsequent database and API development.
          Implementation status will be updated as
          development progresses.
        </div>

        <Link to="/" className="roadmap-back">
          ← Back to homepage
        </Link>

        <footer className="roadmap-footer">
          Schemly — Internal Development Roadmap v0.1.0
        </footer>
      </div>
    </main>
  )
}

export default RoadmapPage
