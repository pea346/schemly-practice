import Card from './Card'
import './FeatureCard.css'

function FeatureCard({ number, title, description }) {
  return (
    <Card className="feature-card">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </Card>
  )
}

export default FeatureCard