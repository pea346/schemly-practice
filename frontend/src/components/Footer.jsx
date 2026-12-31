import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h3>Schemly.</h3>
        <p>Data-driven residential construction planning.</p>
      </div>

      <p>
        © {new Date().getFullYear()} Schemly.
        All rights reserved.
      </p>
    </footer>
  )
}

export default Footer