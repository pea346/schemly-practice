import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="brand">
          Schemly.
        </Link>

        <div className="nav-links">
          <Link
            to="/"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >
            Home
          </Link>

          <a href="/#features">Features</a>
          <a href="/#about">About</a>
        </div>

        <Link to="/login" className="nav-login">
          Login
        </Link>
      </nav>
    </header>
  )
}

export default Navbar