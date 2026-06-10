import { useState, useEffect } from 'react'

const KEY  = 'eduzz_proto_auth'
const HASH = btoa('eduzz123')

const styles = {
  overlay: {
    position: 'fixed', inset: 0, display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    background: '#0f172a', zIndex: 99999,
    fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
  },
  card: {
    background: '#1e293b', border: '1px solid #334155',
    borderRadius: 16, padding: '40px 48px', width: '100%',
    maxWidth: 400, textAlign: 'center',
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
  },
  logo: {
    display: 'inline-flex', alignItems: 'center',
    gap: 10, marginBottom: 28,
  },
  logoIcon: {
    width: 42, height: 42,
    background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    borderRadius: 10, display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    fontSize: 20,
  },
  logoText: { fontSize: 18, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.3px' },
  title:    { fontSize: 22, fontWeight: 700, color: '#f1f5f9', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#64748b', marginBottom: 32 },
  inputWrap: { position: 'relative', marginBottom: 12 },
  input: (shake) => ({
    width: '100%', padding: '12px 44px 12px 16px',
    background: '#0f172a', border: `1.5px solid ${shake ? '#ef4444' : '#334155'}`,
    borderRadius: 10, color: '#f1f5f9', fontSize: 15,
    fontFamily: 'inherit', outline: 'none', letterSpacing: 2,
    animation: shake ? 'shake 0.3s ease' : 'none',
    transition: 'border-color 0.2s',
  }),
  toggle: {
    position: 'absolute', right: 12, top: '50%',
    transform: 'translateY(-50%)', background: 'none',
    border: 'none', cursor: 'pointer', color: '#64748b',
    fontSize: 16, padding: 4, lineHeight: 1,
  },
  error: { fontSize: 13, color: '#ef4444', marginBottom: 14, minHeight: 20 },
  btn: {
    width: '100%', padding: 13,
    background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    border: 'none', borderRadius: 10, color: '#fff',
    fontSize: 15, fontWeight: 600, cursor: 'pointer',
    fontFamily: 'inherit', transition: 'opacity 0.2s',
  },
  footer: { marginTop: 24, fontSize: 12, color: '#334155' },
}

export default function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(false)
  const [pwd, setPwd]           = useState('')
  const [show, setShow]         = useState(false)
  const [error, setError]       = useState('')
  const [shake, setShake]       = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(KEY) === HASH) setUnlocked(true)
  }, [])

  function check() {
    if (btoa(pwd) === HASH) {
      sessionStorage.setItem(KEY, HASH)
      setUnlocked(true)
    } else {
      setError('Senha incorreta. Tente novamente.')
      setShake(true)
      setPwd('')
      setTimeout(() => setShake(false), 400)
    }
  }

  if (unlocked) return children

  return (
    <>
      <style>{`
        @keyframes shake {
          0%,100% { transform:translateX(0) }
          25%      { transform:translateX(-6px) }
          75%      { transform:translateX(6px) }
        }
        #gate-input:focus { border-color:#6366f1 !important; }
      `}</style>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🔐</div>
            <span style={styles.logoText}>Eduzz BackOffice</span>
          </div>
          <div style={styles.title}>Acesso Restrito</div>
          <div style={styles.subtitle}>Protótipo interno · insira a senha para continuar</div>

          <div style={styles.inputWrap}>
            <input
              id="gate-input"
              type={show ? 'text' : 'password'}
              value={pwd}
              placeholder="Senha de acesso"
              style={styles.input(shake)}
              onChange={e => { setPwd(e.target.value); setError('') }}
              onKeyDown={e => e.key === 'Enter' && check()}
              autoFocus
            />
            <button style={styles.toggle} onClick={() => setShow(s => !s)} title="Mostrar senha">
              {show ? '🙈' : '👁'}
            </button>
          </div>

          <div style={styles.error}>{error}</div>

          <button style={styles.btn} onClick={check}>Entrar</button>
          <div style={styles.footer}>Eduzz · Uso interno</div>
        </div>
      </div>
    </>
  )
}
