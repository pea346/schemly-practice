import './Card.css'

function Card({ children, className = '' }) {
  return (
    <article className={`schemly-card ${className}`.trim()}>
      {children}
    </article>
  )
}

export default Card