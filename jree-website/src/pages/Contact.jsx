import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', organisation: '', email: '', telephone: '', type: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSent(true)
  }

  const phones = ['+229 01 96 47 59 42', '+229 01 44 12 63 85', '+229 01 94 50 76 61']
  const inputStyle = { width: '100%', background: '#141414', border: '1px solid rgba(201,152,42,0.25)', color: '#F5F0E8', padding: '12px 16px', fontSize: '0.9rem', fontFamily: 'Raleway', outline: 'none', borderRadius: 2 }
  const labelStyle = { display: 'block', color: '#C9982A', fontSize: '0.75rem', fontFamily: 'Cinzel', letterSpacing: 1.5, marginBottom: 6, textTransform: 'uppercase' }

  const besoins = [
    { cat: '🎤 Technique', items: ['Sonorisation', 'Vidéoprojecteurs', 'Microphones', 'Éclairage scène'] },
    { cat: '📦 Matériel', items: ['Tables et chaises', 'Panneaux d\'affichage', 'Banderoles', 'Stylos et cahiers'] },
    { cat: '🍱 Vivres', items: ['Pause-café matin', 'Déjeuner participants', 'Boissons', 'Collations'] },
  ]

  return (
    <main style={{ background: '#0A0A0A', minHeight: '100vh', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0D0D0D, #130800)', padding: '48px 24px', textAlign: 'center', borderBottom: '1px solid rgba(201,152,42,0.2)' }}>
        <div style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', letterSpacing: 6, color: '#C9982A', marginBottom: 12 }}>PARTENARIAT & SPONSORING</div>
        <h1 style={{ fontFamily: 'Cinzel', fontWeight: 900, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', color: '#F5F0E8', marginBottom: 16 }}>
          Soutenir la JREE
        </h1>
        <p style={{ fontFamily: 'Raleway', fontStyle: 'italic', color: '#F0C040', fontSize: '1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}>
          « Soutenir la JREE, c'est préparer la relève et garantir une sécurité pour la population »
        </p>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48 }}>
          {/* LEFT: Info */}
          <div>
            {/* Contacts */}
            <div style={{ marginBottom: 40 }}>
              <h3 style={{ fontFamily: 'Cinzel', color: '#F0C040', marginBottom: 20, letterSpacing: 2, fontSize: '1rem' }}>NOUS CONTACTER</h3>
              {phones.map((p, i) => (
                <a key={i} href={`tel:${p.replace(/\s/g, '')}`} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px',
                  background: '#111', border: '1px solid rgba(201,152,42,0.2)', borderRadius: 4, marginBottom: 10,
                  color: '#F5F0E8', fontSize: '0.9rem', fontFamily: 'Cinzel', letterSpacing: 1,
                  transition: 'all 0.3s',
                }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = '#C9982A'; e.currentTarget.style.background = 'rgba(201,152,42,0.08)' }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(201,152,42,0.2)'; e.currentTarget.style.background = '#111' }}>
                  <span style={{ fontSize: 20 }}>📞</span>
                  {p}
                </a>
              ))}
              <div style={{ padding: '14px 20px', background: '#111', border: '1px solid rgba(201,152,42,0.2)', borderRadius: 4, marginTop: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'rgba(245,240,232,0.7)', fontSize: '0.85rem' }}>
                  <span style={{ fontSize: 20 }}>📍</span>
                  <span>Abomey-Calavi, Bénin · UAC / Bibliothèque Bénin Excellence</span>
                </div>
              </div>
            </div>

            {/* Tableau des besoins */}
            <div>
              <h3 style={{ fontFamily: 'Cinzel', color: '#F0C040', marginBottom: 20, letterSpacing: 2, fontSize: '1rem' }}>TABLEAU DES BESOINS</h3>
              {besoins.map((b, i) => (
                <div key={i} style={{ marginBottom: 16, background: '#111', border: '1px solid rgba(201,152,42,0.15)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ background: 'rgba(201,152,42,0.12)', padding: '10px 16px', fontFamily: 'Cinzel', color: '#F0C040', fontSize: '0.85rem', letterSpacing: 1 }}>
                    {b.cat}
                  </div>
                  <div style={{ padding: '12px 16px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {b.items.map((item, j) => (
                      <span key={j} style={{ background: 'rgba(201,152,42,0.07)', border: '1px solid rgba(201,152,42,0.15)', color: 'rgba(245,240,232,0.7)', padding: '4px 10px', fontSize: '0.78rem', borderRadius: 2 }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Appel parrainage */}
            <div style={{ background: 'linear-gradient(135deg, rgba(204,28,28,0.08), rgba(201,152,42,0.05))', border: '1px solid rgba(204,28,28,0.25)', borderRadius: 4, padding: 24, marginTop: 24 }}>
              <h4 style={{ fontFamily: 'Cinzel', color: '#FF6B6B', marginBottom: 12, letterSpacing: 1, fontSize: '0.9rem' }}>🤝 PARRAINAGE PROFESSIONNEL</h4>
              <p style={{ color: 'rgba(245,240,232,0.7)', lineHeight: 1.8, fontSize: '0.85rem' }}>
                Vous pouvez également parrainer un étudiant en lui offrant : un <strong style={{ color: '#F0C040' }}>stage</strong>, une <strong style={{ color: '#F0C040' }}>opportunité d'insertion professionnelle</strong> ou un accompagnement en <strong style={{ color: '#F0C040' }}>entrepreneuriat</strong>.
              </p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div>
            <h3 style={{ fontFamily: 'Cinzel', color: '#F0C040', marginBottom: 24, letterSpacing: 2, fontSize: '1rem' }}>
              {sent ? '✅ MESSAGE ENVOYÉ' : 'FORMULAIRE DE CONTACT'}
            </h3>

            {sent ? (
              <div style={{ background: 'rgba(201,152,42,0.07)', border: '1px solid rgba(201,152,42,0.3)', padding: 32, borderRadius: 4, textAlign: 'center' }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🙏</div>
                <h4 style={{ fontFamily: 'Cinzel', color: '#F0C040', marginBottom: 12 }}>Merci pour votre intérêt !</h4>
                <p style={{ color: 'rgba(245,240,232,0.7)', lineHeight: 1.8, fontSize: '0.9rem' }}>
                  Votre message a bien été reçu. Notre équipe vous contactera dans les plus brefs délais pour discuter de votre partenariat avec la JREE 2026.
                </p>
                <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {phones.map((p, i) => (
                    <a key={i} href={`tel:${p.replace(/\s/g, '')}`} style={{ color: '#F0C040', fontFamily: 'Cinzel', fontSize: '0.8rem', letterSpacing: 1 }}>{p}</a>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: '#111', border: '1px solid rgba(201,152,42,0.15)', padding: 32, borderRadius: 4 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                  <div>
                    <label style={labelStyle}>Nom complet *</label>
                    <input name="nom" value={form.nom} onChange={handle} required style={inputStyle} placeholder="Votre nom"
                      onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                  </div>
                  <div>
                    <label style={labelStyle}>Organisation</label>
                    <input name="organisation" value={form.organisation} onChange={handle} style={inputStyle} placeholder="Entreprise / ONG"
                      onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                  </div>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handle} required style={inputStyle} placeholder="votre@email.com"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Téléphone</label>
                  <input name="telephone" value={form.telephone} onChange={handle} style={inputStyle} placeholder="+229 XX XX XX XX"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Type de soutien souhaité *</label>
                  <select name="type" value={form.type} onChange={handle} required style={{ ...inputStyle, appearance: 'none' }}>
                    <option value="">— Sélectionner —</option>
                    {['Sponsor financier principal','Parrainage d\'une rubrique (Technique, Matériel, Vivres)','Parrainage professionnel (stage, insertion)','Don en nature','Médias / Communication','Autre'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>Votre message *</label>
                  <textarea name="message" value={form.message} onChange={handle} required rows={5} style={{ ...inputStyle, resize: 'vertical' }}
                    placeholder="Décrivez votre souhait de partenariat, vos disponibilités ou toute question..."
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', border: 'none', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                  {loading ? 'Envoi en cours...' : '📩 Envoyer le message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
