import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const nav = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Expertise', '#expertise'],
    ['Experience', '#experience'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="nav-shell">
      <a href="#home" className="brand">VH<span>.</span></a>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
