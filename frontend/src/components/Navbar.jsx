
import Button from './Button'
import './Navbar.css'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <a href="/#home" className="brand">
          Schemly.
        </a>

        <div className="nav-links">

          <a href="/#home">Home</a>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
        </div>

        <Button
          to="/login"
          variant="primary"
          className="nav-login"
        >
          Login
        </Button>
      </nav>
    </header>
  )
}

export default Navbar