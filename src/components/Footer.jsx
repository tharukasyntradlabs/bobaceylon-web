import logo from '../assets/bobaceylon-logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <img src={logo} alt="BobaCeylon logo" className="footer-logo" />
        <span className="brand">BobaCeylon</span>
        <p>Stay sweet, Stay bubbly.</p>
        <nav className="footer-links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#visit">Visit Us</a>
        </nav>
        <small>© {new Date().getFullYear()} BobaCeylon. All rights reserved.</small>
      </div>
    </footer>
  )
}
