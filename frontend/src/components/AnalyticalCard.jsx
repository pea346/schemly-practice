import Card from './Card'
import './AnalyticalCard.css'

function AnalyticalCard({
  label,
  value,
  description,
  status = 'default',
}) {
  return (
    <Card className="analytical-card">
      <span className="analytical-card-label">
        {label}
      </span>

      <strong
        className={`analytical-card-value analytical-card-${status}`}
      >
        {value}
      </strong>

      <small
        className={`analytical-card-description analytical-card-${status}`}
      >
        {description}
      </small>
    </Card>
  )
}

export default AnalyticalCard