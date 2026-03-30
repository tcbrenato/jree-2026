import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap, Globe, Handshake, Trophy, Users, BookOpen,
  Car, Building2, Mic2, BrainCircuit, UtensilsCrossed, Medal,
  Calendar, MapPin, ArrowRight, ChevronDown, Star, Flame
} from 'lucide-react'

/* ─── Hooks ───────────────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setInView(true)
    }, { threshold })
    obs.observe(node)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function useCountUp(target, duration, start) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    let raf
    const step = (ts) => {
      if (!startTime) startTime = ts
      const p = Math.min((ts - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(ease * target))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, start])
  return count
}

function Reveal({ children, delay = 0, y = 40 }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}s`,
    }}>
      {children}
    </div>
  )
}

/* ─── Data ────────────────────────────────────────────── */
const PROGRAMME = [
  { time: '08h00', Icon: Car,             title: 'Caravane de lancement',   desc: "Départ symbolique pour marquer l'ouverture de la journée" },
  { time: '09h30', Icon: Building2,       title: 'Arrivée & Installation',  desc: 'Accueil des participants et installation dans la salle' },
  { time: '10h00', Icon: Mic2,            title: "Cérémonie d'ouverture",   desc: 'Discours officiels et lancement des travaux' },
  { time: '10h30', Icon: BrainCircuit,    title: 'Communications & Panels', desc: "Conférences, débats et partages d'expériences entre experts" },
  { time: '12h00', Icon: UtensilsCrossed, title: 'Pause déjeuner',          desc: 'Moment de networking et de partage entre participants' },
  { time: '16h00', Icon: Medal,           title: 'Clôture & Remise',        desc: 'Remise des attestations et fin des activités' },
]

const EDITIONS = [
  { year: '2025', bourse: 'Développement Web',  color: '#C9982A', rgb: '201,152,42',  num: 'III' },
  { year: '2024', bourse: 'Graphisme & Design', color: '#E05252', rgb: '224,82,82',   num: 'II'  },
  { year: '2023', bourse: 'Stylisme & Mode',    color: '#A0845C', rgb: '160,132,92',  num: 'I'   },
]

const MISSIONS = [
  {
    Icon: GraduationCap,
    title: 'Notre Mission',
    text: "La JREE est un espace annuel de réflexion et d'éveil créé pour les jeunes étudiants béninois. Nous croyons que l'éducation est la clé pour réduire le chômage et construire une société plus sûre.",
    accent: '#C9982A',
  },
  {
    Icon: Globe,
    title: 'Notre Vision',
    text: "Réduire l'insécurité et le chômage par l'éducation et la formation. Chaque édition offre des bourses en compétences pratiques pour que nos jeunes deviennent acteurs de leur propre avenir.",
    accent: '#E05252',
  },
  {
    Icon: Handshake,
    title: 'Notre Engagement',
    text: "Sauver des vies, éduquer et former. Chaque année, nous réunissons étudiants, experts et partenaires pour créer des opportunités concrètes et durables pour la jeunesse béninoise.",
    accent: '#C9982A',
  },
]

/* ─── Component ───────────────────────────────────────── */
export default function Home() {
  const [statsRef, statsInView] = useInView(0.3)
  const c1 = useCountUp(3,   1600, statsInView)
  const c2 = useCountUp(300, 2000, statsInView)
  const c3 = useCountUp(4,   1800, statsInView)
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main style={{ background: '#070707', color: '#EDE8DE', fontFamily: "'Raleway', sans-serif", overflowX: 'hidden' }}>

      {/* ══════════════════════════════════════
          CSS GLOBAL
      ══════════════════════════════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Raleway:ital,wght@0,300;0,400;0,600;0,700;1,300&display=swap');

        :root {
          --gold: #C9982A;
          --gold-lt: #F0C040;
          --gold-dk: #7A5C10;
          --red: #E05252;
          --bg: #070707;
          --bg2: #0C0C0C;
          --bg3: #111111;
          --text: #EDE8DE;
          --text-dim: rgba(237,232,222,0.55);
          --border: rgba(201,152,42,0.18);
        }

        @keyframes heroFadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes floatLogo {
          0%,100% { transform: translateY(0) rotate(-1deg); }
          50%      { transform: translateY(-18px) rotate(1deg); }
        }
        @keyframes glowPulse {
          0%,100% { opacity:.45; }
          50%      { opacity:.9; }
        }
        @keyframes scrollBounce {
          0%,100% { transform:translateY(0); opacity:.4; }
          50%      { transform:translateY(8px); opacity:1; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }

        .hero-anim-1 { animation: heroFadeUp .9s cubic-bezier(.16,1,.3,1) .2s both; }
        .hero-anim-2 { animation: heroFadeUp .9s cubic-bezier(.16,1,.3,1) .38s both; }
        .hero-anim-3 { animation: heroFadeUp .9s cubic-bezier(.16,1,.3,1) .52s both; }
        .hero-anim-4 { animation: heroFadeUp .9s cubic-bezier(.16,1,.3,1) .66s both; }
        .hero-anim-5 { animation: heroFadeUp .9s cubic-bezier(.16,1,.3,1) .80s both; }

        .shimmer-text {
          background: linear-gradient(90deg, #C9982A 0%, #F0C040 30%, #fff 50%, #F0C040 70%, #C9982A 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .card-mission {
          position: relative;
          background: linear-gradient(145deg, #0F0F0F, #0A0A0A);
          border: 1px solid var(--border);
          padding: 40px 32px;
          overflow: hidden;
          transition: transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s;
        }
        .card-mission::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0;
          transition: opacity .4s;
        }
        .card-mission:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(201,152,42,0.08); }
        .card-mission:hover::before { opacity: 1; }

        .stat-num {
          font-family: 'Cinzel', serif;
          font-size: clamp(3rem, 7vw, 5rem);
          font-weight: 900;
          line-height: 1;
          color: var(--gold-lt);
        }

        .edition-card {
          position: relative;
          padding: 44px 28px 36px;
          text-align: center;
          transition: transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s;
          overflow: hidden;
          cursor: default;
        }
        .edition-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 120%, var(--card-color) 0%, transparent 65%);
          opacity: 0;
          transition: opacity .4s;
        }
        .edition-card:hover { transform: translateY(-5px); }
        .edition-card:hover::after { opacity: .06; }

        .timeline-dot {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1.5px solid var(--gold);
          background: var(--bg2);
          display: flex; align-items: center; justify-content: center;
          color: var(--gold);
          flex-shrink: 0;
          transition: background .3s, color .3s, box-shadow .3s;
          position: relative;
          z-index: 2;
        }

        .timeline-row:hover .timeline-dot {
          background: var(--gold);
          color: #070707;
          box-shadow: 0 0 16px rgba(201,152,42,.4);
        }

        .timeline-card {
          flex: 1;
          background: linear-gradient(135deg, #0E0E0E, #0A0A0A);
          border: 1px solid rgba(201,152,42,0.1);
          border-left: 2px solid var(--gold);
          padding: 16px 22px;
          transition: border-left-color .3s, background .3s;
        }
        .timeline-row:hover .timeline-card {
          border-left-color: var(--gold-lt);
          background: linear-gradient(135deg, #121208, #0A0A07);
        }

        .partner-chip {
          padding: 10px 24px;
          border: 1px solid rgba(201,152,42,0.18);
          font-family: 'Cinzel', serif;
          font-size: .78rem;
          letter-spacing: 1px;
          color: var(--text-dim);
          background: rgba(201,152,42,0.025);
          transition: all .3s;
          cursor: default;
        }
        .partner-chip:hover {
          border-color: rgba(201,152,42,.5);
          color: var(--gold-lt);
          background: rgba(201,152,42,.06);
        }

        .btn-main {
          display: inline-flex; align-items: center; gap: 9px;
          background: linear-gradient(135deg, #C9982A, #8B6A14);
          color: #070707;
          font-family: 'Cinzel', serif;
          font-weight: 700;
          font-size: .82rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 15px 34px;
          border: none;
          clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
          transition: all .3s;
          text-decoration: none;
          cursor: pointer;
        }
        .btn-main:hover {
          background: linear-gradient(135deg, #F0C040, #C9982A);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(201,152,42,.35);
        }

        .btn-ghost {
          display: inline-flex; align-items: center; gap: 9px;
          background: transparent;
          color: var(--gold-lt);
          font-family: 'Cinzel', serif;
          font-weight: 700;
          font-size: .82rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 14px 33px;
          border: 1.5px solid var(--gold);
          clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
          transition: all .3s;
          text-decoration: none;
          cursor: pointer;
        }
        .btn-ghost:hover {
          background: rgba(201,152,42,.12);
          border-color: var(--gold-lt);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(201,152,42,.15);
        }

        .section-label {
          font-family: 'Cinzel', serif;
          font-size: .65rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--gold);
          display: flex;
          align-items: center;
          gap: 12px;
          justify-content: center;
          margin-bottom: 16px;
        }
        .section-label::before, .section-label::after {
          content: '';
          width: 32px; height: 1px;
          background: var(--gold);
          opacity: .5;
        }

        .section-h2 {
          font-family: 'Cinzel', serif;
          font-weight: 900;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          color: var(--text);
          text-align: center;
          letter-spacing: 2px;
          line-height: 1.15;
        }

        .divider-gold {
          display: block;
          width: 64px; height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          margin: 18px auto 0;
        }

        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-right { display: none !important; }
          .hero-left { min-height: 100vh !important; }
        }
      `}</style>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '55% 45%',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 72,
      }} className="hero-grid">

        {/* — Fond noise global — */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.018,
          pointerEvents: 'none',
        }} />

        {/* Lueur ambiante dorée en bas à droite */}
        <div style={{
          position: 'absolute',
          bottom: -120, right: -80,
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,152,42,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'glowPulse 4s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          top: -100, left: -60,
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,152,42,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* ─ Colonne gauche ─ */}
        <div className="hero-left" style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'clamp(40px,6vw,88px) clamp(24px,5vw,72px)',
          position: 'relative',
          zIndex: 2,
        }}>

          {/* Badge édition */}
          <div className="hero-anim-1" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 32,
            width: 'fit-content',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 16px 6px 6px',
              border: '1px solid rgba(201,152,42,0.35)',
              background: 'rgba(201,152,42,0.06)',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'linear-gradient(135deg, #C9982A, #8B6A14)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Flame size={13} color="#070707" strokeWidth={2.5} />
              </div>
              <span style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '.68rem',
                letterSpacing: 3,
                color: '#C9982A',
                textTransform: 'uppercase',
              }}>
                ONG La Porte · IV<sup style={{ fontSize: '.5rem' }}>ème</sup> Édition
              </span>
            </div>
          </div>

          {/* Logo */}
          <div className="hero-anim-2" style={{ marginBottom: 24 }}>
            <img
              src="/logo.png"
              alt="JREE"
              style={{
                height: 80,
                filter: 'drop-shadow(0 0 20px rgba(201,152,42,0.4))',
              }}
            />
          </div>

          {/* Titre */}
          <h1 className="hero-anim-2" style={{
            fontFamily: 'Cinzel, serif',
            fontWeight: 900,
            fontSize: 'clamp(2.1rem, 4vw, 3.6rem)',
            lineHeight: 1.08,
            marginBottom: 24,
            color: '#EDE8DE',
            letterSpacing: 1,
          }}>
            Journée de<br />Réflexion des<br />
            <span className="shimmer-text">Étudiants Éveillés</span>
          </h1>

          {/* Slogan */}
          <p className="hero-anim-3" style={{
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(.95rem, 1.4vw, 1.1rem)',
            color: 'rgba(237,232,222,0.6)',
            marginBottom: 36,
            paddingLeft: 18,
            borderLeft: '2px solid rgba(201,152,42,0.6)',
            lineHeight: 1.75,
          }}>
            « Éveiller les consciences<br />pour bâtir l'avenir »
          </p>

          {/* Badges info */}
          <div className="hero-anim-4" style={{
            display: 'flex', gap: 10, marginBottom: 40, flexWrap: 'wrap',
          }}>
            {[
              { icon: <Calendar size={12} strokeWidth={2} />, text: '30 AVRIL 2026', color: '#E05252', bg: 'rgba(224,82,82,0.07)', border: 'rgba(224,82,82,0.35)' },
              { icon: <MapPin size={12} strokeWidth={2} />,   text: 'ABOMEY-CALAVI', color: '#F0C040', bg: 'rgba(201,152,42,0.07)', border: 'rgba(201,152,42,0.35)' },
            ].map(({ icon, text, color, bg, border }, i) => (
              <span key={i} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '8px 16px',
                background: bg,
                border: `1px solid ${border}`,
                color,
                fontFamily: 'Cinzel, serif',
                fontSize: '.7rem',
                letterSpacing: 2,
              }}>
                {icon} {text}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="hero-anim-5" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/inscription" className="btn-main">
              S'inscrire — C'est Gratuit <ArrowRight size={14} strokeWidth={2.5} />
            </Link>
            <Link to="/contact" className="btn-ghost">
              Devenir Sponsor
            </Link>
          </div>

          {/* Scroll */}
          <button
            onClick={() => scrollTo('missions')}
            style={{
              marginTop: 52,
              background: 'none', border: 'none',
              color: 'rgba(201,152,42,0.5)',
              display: 'flex', alignItems: 'center', gap: 8,
              fontSize: '.68rem',
              fontFamily: 'Cinzel, serif',
              letterSpacing: 3,
              cursor: 'pointer',
              animation: 'scrollBounce 2.5s ease-in-out infinite',
            }}
          >
            <ChevronDown size={15} /> DÉCOUVRIR
          </button>
        </div>

        {/* ─ Colonne droite ─ */}
        <div className="hero-right" style={{
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Bg image */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: .18,
            filter: 'sepia(.4) saturate(.5)',
          }} />
          {/* Gradient fondu */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, #070707 0%, rgba(7,7,7,.15) 35%, transparent 100%), linear-gradient(to top, #070707 0%, transparent 40%)',
          }} />

          {/* Cercle décoratif rotatif */}
          <div style={{
            position: 'absolute',
            width: 480, height: 480,
            border: '1px solid rgba(201,152,42,0.08)',
            borderRadius: '50%',
            animation: 'rotateSlow 60s linear infinite',
          }}>
            {[0, 90, 180, 270].map((deg, i) => (
              <div key={i} style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: 6, height: 6,
                borderRadius: '50%',
                background: '#C9982A',
                opacity: .5,
                transform: `rotate(${deg}deg) translateX(237px) translateY(-50%)`,
              }} />
            ))}
          </div>
          <div style={{
            position: 'absolute',
            width: 340, height: 340,
            border: '1px solid rgba(201,152,42,0.06)',
            borderRadius: '50%',
            animation: 'rotateSlow 40s linear infinite reverse',
          }} />

          {/* Contenu central */}
          <div style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}>
            <img
              src="/logo.png"
              alt="JREE"
              style={{
                width: 'min(280px, 75%)',
                filter: 'drop-shadow(0 0 48px rgba(201,152,42,0.55))',
                animation: 'floatLogo 7s ease-in-out infinite',
              }}
            />
            <p style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '.72rem',
              letterSpacing: 5,
              color: 'rgba(201,152,42,0.65)',
              textTransform: 'uppercase',
            }}>
              Éduquer · Former · Éveiller
            </p>
            <div style={{
              width: 96, height: 1,
              background: 'linear-gradient(90deg, transparent, #C9982A, transparent)',
            }} />
            <div style={{
              padding: '10px 28px',
              border: '1px solid rgba(201,152,42,0.3)',
              background: 'rgba(7,7,7,0.65)',
              backdropFilter: 'blur(10px)',
              fontFamily: 'Cinzel, serif',
              fontSize: '.78rem',
              letterSpacing: 3,
              color: '#F0C040',
            }}>
              IV<sup style={{ fontSize: '.52rem' }}>ÈME</sup> ÉDITION — 2026
            </div>
          </div>
        </div>

        {/* Ligne basse */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(201,152,42,.5), rgba(224,82,82,.4), rgba(201,152,42,.5), transparent)',
        }} />
      </section>

      {/* ══════════════════════════════════════
          MISSIONS
      ══════════════════════════════════════ */}
      <section id="missions" style={{ padding: '110px 0', background: '#0A0A0A', position: 'relative', overflow: 'hidden' }}>
        {/* Déco bg */}
        <div style={{
          position: 'absolute',
          right: -200, top: '50%',
          width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,152,42,0.04) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
          <Reveal>
            <p className="section-label">Qui Sommes-Nous</p>
            <h2 className="section-h2">Notre Raison d'Être</h2>
            <span className="divider-gold" />
          </Reveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 2,
            marginTop: 56,
          }}>
            {MISSIONS.map(({ Icon, title, text, accent }, i) => (
              <Reveal key={i} delay={i * 0.13}>
                <div className="card-mission" style={{ '--card-accent': accent }}>
                  {/* Numéro décoratif */}
                  <div style={{
                    position: 'absolute',
                    top: 20, right: 24,
                    fontFamily: 'Cinzel, serif',
                    fontSize: '4rem',
                    fontWeight: 900,
                    color: 'rgba(201,152,42,0.05)',
                    lineHeight: 1,
                    userSelect: 'none',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  <div style={{
                    width: 48, height: 48,
                    borderRadius: '12px',
                    background: `rgba(201,152,42,0.08)`,
                    border: `1px solid rgba(201,152,42,0.2)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#C9982A',
                    marginBottom: 24,
                  }}>
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 style={{
                    fontFamily: 'Cinzel, serif',
                    color: '#F0C040',
                    fontSize: '1rem',
                    letterSpacing: 1,
                    marginBottom: 14,
                  }}>
                    {title}
                  </h3>
                  <p style={{
                    color: 'rgba(237,232,222,0.6)',
                    lineHeight: 1.85,
                    fontSize: '.88rem',
                  }}>
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS
      ══════════════════════════════════════ */}
      <section ref={statsRef} style={{
        padding: '80px 0',
        background: 'linear-gradient(160deg, #0A0A0A 0%, #0F0B01 50%, #0A0A0A 100%)',
        borderTop: '1px solid rgba(201,152,42,0.1)',
        borderBottom: '1px solid rgba(201,152,42,0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(201,152,42,0.015) 0px, rgba(201,152,42,0.015) 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, rgba(201,152,42,0.015) 0px, rgba(201,152,42,0.015) 1px, transparent 1px, transparent 80px)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 0,
          }}>
            {[
              { Icon: Trophy,   val: c1, suffix: '+', label: 'Éditions réalisées', sub: 'depuis 2023' },
              { Icon: Users,    val: c2, suffix: '+', label: 'Étudiants touchés',  sub: 'dans tout le Bénin' },
              { Icon: BookOpen, val: c3, suffix: '',  label: 'Bourses octroyées',  sub: 'compétences pratiques' },
            ].map(({ Icon, val, suffix, label, sub }, i) => (
              <div key={i} style={{
                padding: '20px 32px',
                textAlign: 'center',
                borderRight: i < 2 ? '1px solid rgba(201,152,42,0.1)' : 'none',
              }}>
                <Icon size={20} color="rgba(201,152,42,0.5)" strokeWidth={1.5} style={{ marginBottom: 16 }} />
                <div className="stat-num">{val}{suffix}</div>
                <div style={{
                  color: 'rgba(237,232,222,0.7)',
                  fontSize: '.82rem',
                  letterSpacing: 1,
                  marginTop: 6,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}>
                  {label}
                </div>
                <div style={{
                  color: 'rgba(237,232,222,0.3)',
                  fontSize: '.72rem',
                  letterSpacing: 1,
                  marginTop: 4,
                  fontStyle: 'italic',
                }}>
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          IMPACT & ÉDITIONS
      ══════════════════════════════════════ */}
      <section id="impact" style={{ padding: '110px 0', background: '#070707', position: 'relative' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
          <Reveal>
            <p className="section-label">Nos Réalisations</p>
            <h2 className="section-h2">Impact & Éditions</h2>
            <p style={{
              textAlign: 'center',
              color: 'rgba(237,232,222,0.5)',
              fontSize: '1rem',
              fontWeight: 300,
              marginTop: 12,
            }}>
              Des bourses qui changent des vies depuis 2023
            </p>
            <span className="divider-gold" />
          </Reveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20,
            marginTop: 56,
            marginBottom: 72,
          }}>
            {EDITIONS.map((ed, i) => (
              <Reveal key={i} delay={i * 0.14}>
                <div
                  className="edition-card"
                  style={{
                    '--card-color': ed.color,
                    background: `linear-gradient(145deg, #0D0D0D, #0A0A0A)`,
                    border: `1px solid rgba(${ed.rgb}, 0.2)`,
                  }}
                >
                  {/* Numéro romain déco */}
                  <div style={{
                    position: 'absolute',
                    top: 16, right: 20,
                    fontFamily: 'Cinzel, serif',
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: `rgba(${ed.rgb}, 0.15)`,
                    letterSpacing: 2,
                  }}>
                    {ed.num}
                  </div>

                  {/* Année */}
                  <div style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: 'clamp(2.8rem, 6vw, 4rem)',
                    fontWeight: 900,
                    color: ed.color,
                    lineHeight: 1,
                    marginBottom: 16,
                    position: 'relative',
                  }}>
                    {ed.year}
                  </div>

                  {/* Séparateur */}
                  <div style={{
                    width: 40, height: 1,
                    background: `rgba(${ed.rgb}, 0.4)`,
                    margin: '0 auto 16px',
                  }} />

                  <div style={{
                    fontFamily: 'Cinzel, serif',
                    color: 'rgba(237,232,222,0.4)',
                    fontSize: '.65rem',
                    letterSpacing: 3,
                    marginBottom: 8,
                    textTransform: 'uppercase',
                  }}>
                    Bourse en
                  </div>
                  <div style={{
                    fontSize: '.95rem',
                    fontWeight: 700,
                    color: ed.color,
                    fontFamily: 'Raleway, sans-serif',
                    letterSpacing: .5,
                  }}>
                    {ed.bourse}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Partenaires */}
          <Reveal delay={0.2}>
            <div style={{
              borderTop: '1px solid rgba(201,152,42,0.1)',
              paddingTop: 48,
            }}>
              <p style={{
                fontFamily: 'Cinzel, serif',
                color: 'rgba(201,152,42,0.6)',
                textAlign: 'center',
                fontSize: '.65rem',
                letterSpacing: 4,
                textTransform: 'uppercase',
                marginBottom: 24,
              }}>
                Partenaires de confiance
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                {['Sacom Digital Agency', 'COGITO-ART', 'ONG La Porte', 'Partenaires 2026'].map((p, i) => (
                  <div key={i} className="partner-chip">{p}</div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROGRAMME
      ══════════════════════════════════════ */}
      <section id="programme" style={{ padding: '110px 0', background: '#0A0A0A', position: 'relative', overflow: 'hidden' }}>
        {/* Déco gauche */}
        <div style={{
          position: 'absolute',
          left: -200, top: '50%',
          width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,152,42,0.04) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
          <Reveal>
            <p className="section-label">Déroulé de l'événement</p>
            <h2 className="section-h2">Programme de la Journée</h2>
            <p style={{
              textAlign: 'center',
              color: 'rgba(237,232,222,0.45)',
              fontSize: '.9rem',
              marginTop: 10,
            }}>
              30 Avril 2026 · Abomey-Calavi
            </p>
            <span className="divider-gold" />
          </Reveal>

          <div style={{ position: 'relative', marginTop: 56 }}>
            {/* Ligne verticale */}
            <div style={{
              position: 'absolute',
              left: 90,
              top: 18, bottom: 18,
              width: 1,
              background: 'linear-gradient(180deg, transparent, rgba(201,152,42,0.25) 8%, rgba(201,152,42,0.25) 92%, transparent)',
            }} />

            {PROGRAMME.map(({ time, Icon, title, desc }, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="timeline-row" style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 0,
                  marginBottom: 24,
                }}>
                  {/* Heure */}
                  <div style={{
                    width: 72,
                    textAlign: 'right',
                    paddingTop: 9,
                    flexShrink: 0,
                    paddingRight: 4,
                  }}>
                    <span style={{
                      fontFamily: 'Cinzel, serif',
                      fontSize: '.7rem',
                      color: '#F0C040',
                      fontWeight: 700,
                      letterSpacing: .5,
                    }}>
                      {time}
                    </span>
                  </div>

                  {/* Dot */}
                  <div style={{ width: 36, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                    <div className="timeline-dot">
                      <Icon size={14} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="timeline-card" style={{ marginLeft: 14 }}>
                    <h4 style={{
                      fontFamily: 'Cinzel, serif',
                      color: '#EDE8DE',
                      fontSize: '.88rem',
                      marginBottom: 5,
                      letterSpacing: .5,
                    }}>
                      {title}
                    </h4>
                    <p style={{
                      color: 'rgba(237,232,222,0.5)',
                      fontSize: '.8rem',
                      lineHeight: 1.65,
                    }}>
                      {desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA FINAL
      ══════════════════════════════════════ */}
      <section style={{
        padding: '110px 0',
        background: 'linear-gradient(160deg, #070707 0%, #100D00 50%, #070707 100%)',
        borderTop: '1px solid rgba(201,152,42,0.12)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}>
        {/* Lueurs */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,152,42,0.07) 0%, transparent 65%)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          width: 800, height: 400,
          borderRadius: '50%',
          border: '1px solid rgba(201,152,42,0.05)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
          <Reveal>
            {/* Icône */}
            <div style={{
              display: 'flex', justifyContent: 'center', marginBottom: 28,
            }}>
              <div style={{
                width: 72, height: 72,
                borderRadius: '50%',
                border: '1px solid rgba(201,152,42,0.3)',
                background: 'rgba(201,152,42,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#F0C040',
              }}>
                <GraduationCap size={32} strokeWidth={1.3} />
              </div>
            </div>

            <p className="section-label" style={{ justifyContent: 'center' }}>Rejoins le Mouvement</p>

            <h2 style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(1.7rem, 4vw, 2.8rem)',
              fontWeight: 900,
              color: '#EDE8DE',
              marginBottom: 18,
              lineHeight: 1.2,
              letterSpacing: 1,
            }}>
              Prêt à Éveiller ta<br />Conscience ?
            </h2>

            <p style={{
              color: 'rgba(237,232,222,0.55)',
              fontSize: '1rem',
              lineHeight: 1.9,
              marginBottom: 44,
              fontWeight: 300,
            }}>
              Inscris-toi gratuitement à la JREE 2026 et rejoins les étudiants éveillés qui construisent l'avenir du Bénin.
            </p>

            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/inscription" className="btn-main">
                Je M'inscris — C'est Gratuit <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Soutenir la JREE
              </Link>
            </div>

            {/* Ligne déco bas */}
            <div style={{
              marginTop: 60,
              display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center',
            }}>
              <div style={{ width: 40, height: 1, background: 'rgba(201,152,42,0.3)' }} />
              <span style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '.6rem',
                letterSpacing: 3,
                color: 'rgba(201,152,42,0.4)',
                textTransform: 'uppercase',
              }}>
                Éduquer · Former · Éveiller
              </span>
              <div style={{ width: 40, height: 1, background: 'rgba(201,152,42,0.3)' }} />
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  )
}