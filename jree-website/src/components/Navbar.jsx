import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Ferme le menu mobile au changement de page
  useEffect(() => setMenuOpen(false), [location])

  const scrollToSection = (sectionId) => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      // On n'est pas sur la home : naviguer d'abord puis scroller
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    } else {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navLinks = [
    { label: 'Accueil',     type: 'route',   to: '/' },
    { label: 'Programme',   type: 'anchor',  anchor: 'programme' },
    { label: 'Impact',      type: 'anchor',  anchor: 'impact' },
    { label: "S'inscrire",  type: 'route',   to: '/inscription', cta: true },
    { label: 'Contact',     type: 'route',   to: '/contact' },
  ]

  const linkBase = {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: '0.78rem',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    color: '#F5F0E8',
    padding: '4px 0',
    transition: 'color 0.25s',
    textDecoration: 'none',
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.96)' : 'transparent',
      borderBottom: scrolled ? '1px solid rgba(201,152,42,0.2)' : 'none',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      transition: 'all 0.4s ease',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo.png" alt="JREE" style={{ height: 48, width: 48, objectFit: 'contain' }} />
          <span style={{ fontFamily: 'Cinzel, serif', fontWeight: 900, fontSize: '1rem', color: '#F0C040', letterSpacing: 2 }}>
            J.R.E.E
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => {
            if (link.cta) return (
              <Link key={link.label} to={link.to} style={{
                ...linkBase,
                background: 'linear-gradient(135deg, #C9982A, #8B6914)',
                color: '#0A0A0A',
                padding: '8px 20px',
                clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                fontWeight: 700,
              }}>
                {link.label}
              </Link>
            )
            if (link.type === 'anchor') return (
              <button key={link.label}
                onClick={() => scrollToSection(link.anchor)}
                style={{
                  ...linkBase,
                  color: 'rgba(245,240,232,0.8)',
                }}
                onMouseOver={e => e.currentTarget.style.color = '#F0C040'}
                onMouseOut={e => e.currentTarget.style.color = 'rgba(245,240,232,0.8)'}
              >
                {link.label}
              </button>
            )
            return (
              <Link key={link.label} to={link.to} style={{
                ...linkBase,
                color: location.pathname === link.to ? '#F0C040' : 'rgba(245,240,232,0.8)',
                borderBottom: location.pathname === link.to ? '1px solid #C9982A' : 'none',
              }}
                onMouseOver={e => e.currentTarget.style.color = '#F0C040'}
                onMouseOut={e => e.currentTarget.style.color = location.pathname === link.to ? '#F0C040' : 'rgba(245,240,232,0.8)'}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Burger mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none', background: 'none', border: 'none',
          color: '#F0C040', cursor: 'pointer', padding: 4,
        }} className="burger">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div style={{
          background: 'rgba(10,10,10,0.98)',
          borderTop: '1px solid rgba(201,152,42,0.15)',
          padding: '16px 24px 28px',
        }}>
          {navLinks.map((link) => {
            if (link.type === 'anchor') return (
              <button key={link.label}
                onClick={() => scrollToSection(link.anchor)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '13px 0', fontFamily: 'Raleway', fontWeight: 600,
                  fontSize: '0.9rem', letterSpacing: 1, color: '#F5F0E8',
                  background: 'none', border: 'none',
                  borderBottom: '1px solid rgba(201,152,42,0.1)', cursor: 'pointer',
                }}>
                {link.label}
              </button>
            )
            return (
              <Link key={link.label} to={link.to} style={{
                display: 'block', padding: '13px 0', fontFamily: 'Raleway',
                fontWeight: 600, fontSize: '0.9rem', letterSpacing: 1,
                color: link.cta ? '#F0C040' : '#F5F0E8',
                borderBottom: '1px solid rgba(201,152,42,0.1)',
              }}>
                {link.label}
              </Link>
            )
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
