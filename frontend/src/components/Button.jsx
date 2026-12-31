import { Link } from 'react-router-dom'
import './Button.css'

function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const buttonClass =
    `schemly-button schemly-button--${variant} ${className}`.trim()

  if (disabled) {
    return (
      <button
        {...props}
        type={type}
        className={buttonClass}
        disabled
      >
        {children}
      </button>
    )
  }

  if (to) {
    return (
      <Link to={to} className={buttonClass} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={buttonClass} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={buttonClass} {...props}>
      {children}
    </button>
  )
}

export default Button