import { useState } from 'react'
import logo from '../assets/bobaceylon-logo.png'

const links = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About' },
  { href: '#visit', label: 'Visit Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <a href="#top" className="brand">
        <img style={{borderRadius:"50%"}} src={logo} alt="BobaCeylon logo" className="brand-logo" />   
        <b>BobaCeylon</b>
      </a>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="#menu" className="btn btn-small" onClick={() => setOpen(false)}>
          Order Now
        </a>
      </nav>
    </header>
  )
}
