import { useState } from 'react'
import { Link } from 'react-router-dom'

const WHATSAPP_LINK = 'https://chat.whatsapp.com/JREE2026GROUP'

export default function Inscription() {
  const [form, setForm] = useState({
    nom: '', prenom: '', departement: '', commune_origine: '', arrondissement: '',
    commune_residence: '', formation_academique: '', formation_professionnelle: '',
    competence: '', profession: '', email: '', whatsapp: '',
    deja_participe: '', appreciation: '', domaine_interet: '',
    universite: '', niveau: '', filiere: '', motivation: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
    // Open WhatsApp group
    setTimeout(() => window.open(WHATSAPP_LINK, '_blank'), 1500)
  }

  const inputStyle = {
    width: '100%', background: '#141414', border: '1px solid rgba(201,152,42,0.25)',
    color: '#F5F0E8', padding: '12px 16px', fontSize: '0.9rem',
    fontFamily: 'Raleway', outline: 'none', borderRadius: 2,
    transition: 'border-color 0.3s',
  }
  const labelStyle = { display: 'block', color: '#C9982A', fontSize: '0.75rem', fontFamily: 'Cinzel', letterSpacing: 1.5, marginBottom: 6, textTransform: 'uppercase' }
  const fieldGroup = { marginBottom: 20 }

  if (submitted) {
    return (
      <main style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 72 }}>
        <div style={{ textAlign: 'center', padding: 48, maxWidth: 560 }}>
          <div style={{ fontSize: 72, marginBottom: 24 }}>🎉</div>
          <h2 style={{ fontFamily: 'Cinzel', color: '#F0C040', fontSize: '1.8rem', marginBottom: 16 }}>Inscription Confirmée !</h2>
          <p style={{ color: 'rgba(245,240,232,0.75)', lineHeight: 1.8, marginBottom: 24 }}>
            Bienvenue dans la famille JREE ! Tu vas être redirigé vers le groupe WhatsApp officiel de la JREE 2026.
          </p>
          <div style={{ background: 'rgba(201,152,42,0.08)', border: '1px solid rgba(201,152,42,0.3)', padding: 20, marginBottom: 24, borderRadius: 4 }}>
            <p style={{ color: '#F0C040', fontFamily: 'Cinzel', fontSize: '0.9rem', letterSpacing: 1 }}>📅 Rendez-vous le 30 Avril 2026</p>
            <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.85rem', marginTop: 8 }}>Abomey-Calavi · UAC ou Bibliothèque Bénin Excellence</p>
          </div>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer"
            style={{ display: 'inline-block', background: '#25D366', color: '#fff', padding: '14px 32px', fontFamily: 'Cinzel', fontWeight: 700, letterSpacing: 1, borderRadius: 2, marginRight: 12 }}>
            📱 Rejoindre WhatsApp
          </a>
          <Link to="/" className="btn-secondary" style={{ display: 'inline-block', marginTop: 12 }}>Retour Accueil</Link>
        </div>
      </main>
    )
  }

  return (
    <main style={{ background: '#0A0A0A', minHeight: '100vh', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0D0D0D, #130800)', padding: '48px 24px', textAlign: 'center', borderBottom: '1px solid rgba(201,152,42,0.2)' }}>
        <div style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', letterSpacing: 6, color: '#C9982A', marginBottom: 12 }}>JREE 2026 · 4ÈME ÉDITION</div>
        <h1 style={{ fontFamily: 'Cinzel', fontWeight: 900, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', color: '#F5F0E8', marginBottom: 12 }}>
          Formulaire d'Inscription
        </h1>
        <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.9rem', maxWidth: 500, margin: '0 auto' }}>
          Remplis ce formulaire pour réserver ta place. L'inscription est <strong style={{ color: '#F0C040' }}>gratuite et ouverte à tous</strong>.
        </p>
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px' }}>
        {/* Steps indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 40 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div onClick={() => setStep(s)} style={{
                width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: step === s ? '#C9982A' : step > s ? '#8B6914' : 'transparent',
                border: `2px solid ${step >= s ? '#C9982A' : 'rgba(201,152,42,0.3)'}`,
                color: step >= s ? '#0A0A0A' : 'rgba(245,240,232,0.4)', fontFamily: 'Cinzel', fontWeight: 700, fontSize: '0.85rem',
                cursor: 'pointer',
              }}>{s}</div>
              {s < 3 && <div style={{ width: 40, height: 1, background: step > s ? '#C9982A' : 'rgba(201,152,42,0.2)' }} />}
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', color: 'rgba(245,240,232,0.5)', fontSize: '0.8rem', marginBottom: 32, fontFamily: 'Cinzel', letterSpacing: 1 }}>
          {step === 1 ? 'IDENTITÉ' : step === 2 ? 'FORMATION & COMPÉTENCES' : 'MOTIVATION & FINALISATION'}
        </div>

        <form onSubmit={handleSubmit} style={{ background: '#111', border: '1px solid rgba(201,152,42,0.15)', padding: 'clamp(24px,4vw,40px)', borderRadius: 4 }}>
          {step === 1 && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Nom *</label>
                  <input name="nom" value={form.nom} onChange={handle} required style={inputStyle} placeholder="Votre nom de famille"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Prénom(s) *</label>
                  <input name="prenom" value={form.prenom} onChange={handle} required style={inputStyle} placeholder="Vos prénoms"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Département d'origine *</label>
                <select name="departement" value={form.departement} onChange={handle} required style={{ ...inputStyle, appearance: 'none' }}>
                  <option value="">— Sélectionner —</option>
                  {['Alibori','Atacora','Atlantique','Borgou','Collines','Couffo','Donga','Littoral','Mono','Ouémé','Plateau','Zou'].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Commune d'origine *</label>
                  <input name="commune_origine" value={form.commune_origine} onChange={handle} required style={inputStyle} placeholder="Ex: Abomey"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Arrondissement d'origine</label>
                  <input name="arrondissement" value={form.arrondissement} onChange={handle} style={inputStyle} placeholder="Ex: Gnidjazoun"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Commune de résidence actuelle *</label>
                <input name="commune_residence" value={form.commune_residence} onChange={handle} required style={inputStyle} placeholder="Ex: Cotonou"
                  onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Email Gmail *</label>
                  <input name="email" type="email" value={form.email} onChange={handle} required style={inputStyle} placeholder="votremail@gmail.com"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Contact WhatsApp *</label>
                  <input name="whatsapp" value={form.whatsapp} onChange={handle} required style={inputStyle} placeholder="+229 XX XX XX XX"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
              </div>
              <button type="button" onClick={() => setStep(2)} className="btn-primary" style={{ width: '100%', border: 'none', marginTop: 8 }}>
                Étape suivante →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div style={fieldGroup}>
                <label style={labelStyle}>Formation académique (niveau maximum) *</label>
                <select name="formation_academique" value={form.formation_academique} onChange={handle} required style={{ ...inputStyle, appearance: 'none' }}>
                  <option value="">— Sélectionner votre niveau —</option>
                  {['BEPC / Brevet','BAC / Baccalauréat','BAC+1 / Licence 1','BAC+2 / Licence 2','BAC+3 / Licence 3','BAC+4 / Master 1','BAC+5 / Master 2','Doctorat','Autre'].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Université / Établissement</label>
                <input name="universite" value={form.universite} onChange={handle} style={inputStyle} placeholder="Ex: Université d'Abomey-Calavi (UAC)"
                  onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Filière</label>
                  <input name="filiere" value={form.filiere} onChange={handle} style={inputStyle} placeholder="Ex: Informatique"
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
                <div style={fieldGroup}>
                  <label style={labelStyle}>Profession actuelle</label>
                  <input name="profession" value={form.profession} onChange={handle} style={inputStyle} placeholder="Ex: Étudiant, Freelance..."
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Formation professionnelle (para-académique)</label>
                <input name="formation_professionnelle" value={form.formation_professionnelle} onChange={handle} style={inputStyle} placeholder="Ex: Formation en design graphique, Couture..."
                  onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Compétences principales</label>
                <input name="competence" value={form.competence} onChange={handle} style={inputStyle} placeholder="Ex: Communication, Dessin, Programmation..."
                  onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Domaine d'intérêt pour une bourse</label>
                <select name="domaine_interet" value={form.domaine_interet} onChange={handle} style={{ ...inputStyle, appearance: 'none' }}>
                  <option value="">— Sélectionner —</option>
                  {['Informatique / Développement Web','Graphisme & Design','Stylisme & Mode','Entrepreneuriat','Agriculture','Santé','Éducation','Autre'].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" onClick={() => setStep(1)} className="btn-secondary" style={{ flex: 1, border: '1.5px solid rgba(201,152,42,0.5)' }}>
                  ← Retour
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn-primary" style={{ flex: 2, border: 'none' }}>
                  Étape suivante →
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div style={fieldGroup}>
                <label style={labelStyle}>Avez-vous déjà participé à la JREE ? *</label>
                <div style={{ display: 'flex', gap: 16 }}>
                  {['Oui', 'Non'].map(v => (
                    <label key={v} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', color: form.deja_participe === v ? '#F0C040' : 'rgba(245,240,232,0.6)', fontFamily: 'Cinzel', fontSize: '0.85rem', letterSpacing: 1 }}>
                      <input type="radio" name="deja_participe" value={v} checked={form.deja_participe === v} onChange={handle} style={{ accentColor: '#C9982A' }} />
                      {v}
                    </label>
                  ))}
                </div>
              </div>
              {form.deja_participe === 'Oui' && (
                <div style={fieldGroup}>
                  <label style={labelStyle}>Votre appréciation de la dernière édition</label>
                  <textarea name="appreciation" value={form.appreciation} onChange={handle} rows={3} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Partagez votre expérience de la JREE..."
                    onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
                </div>
              )}
              <div style={fieldGroup}>
                <label style={labelStyle}>Pourquoi souhaitez-vous participer à la JREE 2026 ? *</label>
                <textarea name="motivation" value={form.motivation} onChange={handle} required rows={5} style={{ ...inputStyle, resize: 'vertical' }}
                  placeholder="Exprimez votre motivation, vos attentes, ce que vous espérez apprendre ou apporter à la JREE..."
                  onFocus={e => e.target.style.borderColor = '#C9982A'} onBlur={e => e.target.style.borderColor = 'rgba(201,152,42,0.25)'} />
              </div>

              <div style={{ background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.25)', padding: 16, borderRadius: 4, marginBottom: 24 }}>
                <p style={{ color: 'rgba(245,240,232,0.75)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                  <span style={{ color: '#25D366', fontWeight: 700 }}>📱 Note importante :</span> Après votre inscription, vous serez automatiquement redirigé vers le groupe WhatsApp officiel de la JREE 2026 pour rester informé.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" onClick={() => setStep(2)} className="btn-secondary" style={{ flex: 1, border: '1.5px solid rgba(201,152,42,0.5)' }}>
                  ← Retour
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 2, border: 'none', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                  {loading ? 'Inscription en cours...' : "✓ Confirmer l'inscription"}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </main>
  )
}
