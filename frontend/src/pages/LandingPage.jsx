
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'
import Button from '../components/Button'
import './LandingPage.css'

const features = [
  {
    number: '01',
    title: 'Cost Forecasting',
    description:
      'Forecast residential construction costs using historical project data and predictive analytics.',
  },
  {
    number: '02',
    title: 'Budget Analysis',
    description:
      'Compare projected construction costs against the client’s target budget.',
  },
  {
    number: '03',
    title: 'What-if Analysis',
    description:
      'Evaluate alternative design parameters and compare their potential financial impact.',
  },
  {
    number: '04',
    title: 'Cost Benchmarking',
    description:
      'Compare projected costs against historical residential construction records.',
  },
]

function LandingPage() {
  return (
    <div id="home" className="landing-page">
      <Navbar />

      <main>
        <section className="hero">
          <span className="eyebrow">
            PREDICTIVE ANALYTICS FOR ARCHITECTS
          </span>

          <h1>
            Plan smarter.
            <br />
            Forecast costs.
            <br />
            <span>Build with confidence.</span>
          </h1>

          <p>
            Make informed budgeting decisions during
            the early stages of residential architectural
            planning with Schemly.
          </p>

          <CTASection>
            <Button href="#features" variant="primary">
              Explore Features
            </Button>

            <Button href="#about" variant="outlined">
              Learn More
            </Button>
          </CTASection>
        </section>

        <section id="features" className="features-section">
          <span className="eyebrow">CORE FUNCTIONALITIES</span>

          <h2>Better insights. Better decisions.</h2>

          <p className="section-description">
            Designed to support architects throughout
            early-stage construction cost planning.
          </p>

          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard
                key={feature.number}
                number={feature.number}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <span className="eyebrow">ABOUT SCHEMLY</span>

          <h2>Bridging architecture and analytics.</h2>

          <p>
            Schemly is a predictive analytics-driven
            construction cost forecasting and budgeting
            system for residential architectural projects.
            It is designed to assist architects in evaluating
            proposed budgets and comparing design alternatives
            before construction begins.
          </p>

          {import.meta.env.DEV && (
            <Button to="/system-status" variant="outlined">
              Development System Status
            </Button>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default LandingPage