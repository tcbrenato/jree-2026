import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#060606', borderTop: '1px solid rgba(201,152,42,0.2)', padding: '48px 24px 24px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <img src="/logo.png" alt="JREE" style={{ height: 70, marginBottom: 16 }} />
            <p style={{ fontFamily: 'Cinzel', color: '#F0C040', fontWeight: 700, marginBottom: 8 }}>J.R.E.E — 4ème Édition</p>
            <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              Journée de Réflexion des Étudiants Éveillés<br />
              Organisée par ONG LA PORTE
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Cinzel', color: '#C9982A', marginBottom: 16, fontSize: '0.9rem', letterSpacing: 2 }}>NAVIGATION</h4>
            {[['/', 'Accueil'], ['/inscription', "S'inscrire"], ['/contact', 'Contact & Sponsoring']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', color: 'rgba(245,240,232,0.65)', fontSize: '0.85rem', marginBottom: 10, transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color = '#F0C040'}
                onMouseOut={e => e.target.style.color = 'rgba(245,240,232,0.65)'}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Cinzel', color: '#C9982A', marginBottom: 16, fontSize: '0.9rem', letterSpacing: 2 }}>CONTACT</h4>
            <p style={{ color: 'rgba(245,240,232,0.65)', fontSize: '0.85rem', lineHeight: 2 }}>
              📍 Abomey-Calavi, Bénin<br />
              📅 30 Avril 2026<br />
              📞 <a href="tel:+22901964759420" style={{ color: '#F0C040' }}>+229 01 96 47 59 42</a><br />
              📞 <a href="tel:+22901441263850" style={{ color: '#F0C040' }}>+229 01 44 12 63 85</a>
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(201,152,42,0.15)', paddingTop: 20, textAlign: 'center' }}>
          <p style={{ color: 'rgba(245,240,232,0.35)', fontSize: '0.75rem', letterSpacing: 1 }}>
            © 2026 JREE — ONG LA PORTE · Tous droits réservés · Éveiller les consciences pour bâtir l'avenir
          </p>
        </div>
      </div>
    </footer>
  )
}
