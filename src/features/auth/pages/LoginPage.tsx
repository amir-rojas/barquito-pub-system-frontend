import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks'

function getGreeting() {
  const h = new Date().getHours()
  if (h >= 6 && h < 12) return { eyebrow: 'Turno mañana', word1: 'Buenos', word2: 'días' }
  if (h >= 12 && h < 20) return { eyebrow: 'Turno tarde', word1: 'Buenas', word2: 'tardes' }
  return { eyebrow: 'Turno noche', word1: 'Buenas', word2: 'noches' }
}

const KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['clear', '0', 'del'],
]

/* ── Shared style tokens (mirrors mockup CSS vars) ── */
const C = {
  bg0:      '#0c0a09',
  bg1:      '#151211',
  bg2:      '#1e1a18',
  bg3:      '#2a2522',
  bg4:      '#38312d',
  line:     '#2a2522',
  line2:    '#3a332f',
  text1:    '#f5f1ea',
  text2:    '#b8b0a4',
  text3:    '#7a7268',
  text4:    '#4a4540',
  accent:   '#d4a574',
  accentS:  '#8a6a4a',
  green:    '#4ade80',
  red:      '#ef4444',
}

export default function LoginPage() {
  const navigate = useNavigate()
  const loginMutation = useLogin()

  const [nombre, setNombre] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)
  const [pressed, setPressed] = useState<string | null>(null)
  const [now, setNow] = useState(new Date())

  const nombreRef = useRef<HTMLInputElement>(null)
  const submittingRef = useRef(false)

  useEffect(() => { nombreRef.current?.focus() }, [])
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const { eyebrow, word1, word2 } = getGreeting()

  const triggerShake = (msg: string) => {
    setError(msg)
    setShaking(true)
    submittingRef.current = false
    setTimeout(() => {
      setShaking(false)
      setPin('')
      setTimeout(() => setError(''), 800)
    }, 700)
  }

  useEffect(() => {
    if (!nombre.trim() || pin.length !== 4 || submittingRef.current) return
    submittingRef.current = true
    loginMutation.mutate(
      { nombre: nombre.trim(), pin },
      {
        onSuccess: () => navigate('/dashboard'),
        onError: () => triggerShake('PIN incorrecto'),
      },
    )
  }, [pin, nombre])

  const pressKey = useCallback((k: string) => {
    if (shaking || loginMutation.isPending) return
    setPressed(k)
    setTimeout(() => setPressed(null), 130)
    if (k === 'del') {
      setPin(p => p.slice(0, -1))
    } else if (k === 'clear') {
      setPin('')
    } else if (pin.length < 4) {
      setPin(p => p + k)
    }
  }, [shaking, loginMutation.isPending, pin.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') pressKey(e.key)
      else if (e.key === 'Backspace') pressKey('del')
      else if (e.key === 'Escape') pressKey('clear')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pressKey])

  const dateStr = now.toLocaleDateString('es-AR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).toUpperCase()
  const timeStr = now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: C.bg0, color: C.text1, fontFamily: 'var(--font-body)' }}>

      {/* ══════════════════════════════════════
          LEFT PANEL — editorial / atmospheric
      ══════════════════════════════════════ */}
      <div
        className="hidden lg:flex lg:w-[54%] flex-col justify-between relative overflow-hidden"
        style={{ background: C.bg0, borderRight: `1px solid ${C.line}`, padding: '72px' }}
      >
        {/* Orb 1 — peach/amber bloom (ElevenLabs-inspired) */}
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            width: 720, height: 720,
            left: -180, top: -120,
            background: 'radial-gradient(circle, rgba(244,197,168,0.18) 0%, rgba(232,181,87,0.06) 35%, transparent 65%)',
            animation: 'orbDrift 22s ease-in-out infinite',
          }}
        />
        {/* Orb 2 — whisky/accent */}
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            width: 560, height: 560,
            right: -160, bottom: -180,
            background: 'radial-gradient(circle, rgba(212,165,116,0.12) 0%, rgba(212,165,116,0.04) 40%, transparent 70%)',
            animation: 'orbDrift 28s ease-in-out infinite reverse',
          }}
        />
        {/* Hairline crosshatch grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(245,241,234,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,234,0.018) 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
          }}
        />

        {/* Brand mark */}
        <div className="relative flex items-center gap-3.5" style={{ zIndex: 2 }}>
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 40, height: 40,
              borderRadius: 8,
              background: C.bg1,
              border: `1px solid ${C.line2}`,
              color: C.accent,
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 400,
              fontStyle: 'italic',
              lineHeight: 1,
            }}
          >
            B
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400, letterSpacing: '-0.01em', lineHeight: 1, color: C.text1 }}>
              Sistema <em style={{ fontStyle: 'italic', color: C.accent }}>BarQuito</em>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.text4, textTransform: 'uppercase', letterSpacing: '0.18em', marginTop: 6, fontWeight: 500 }}>
              Gestión integral · v2.4
            </div>
          </div>
        </div>

        {/* Hero greeting */}
        <div className="relative" style={{ zIndex: 2, maxWidth: 540 }}>
          {/* Eyebrow with leading line */}
          <div
            className="flex items-center gap-3"
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: C.accent, textTransform: 'uppercase', letterSpacing: '0.22em', fontWeight: 500, marginBottom: 28 }}
          >
            <span style={{ width: 24, height: 1, background: C.accent, display: 'inline-block', flexShrink: 0 }} />
            {eyebrow}
          </div>

          {/* Greeting */}
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 88,
              lineHeight: 0.95,
              letterSpacing: '-0.035em',
              fontWeight: 300,
              color: C.text1,
              marginBottom: 24,
            }}
          >
            <span className="block">{word1}</span>
            <span className="block">
              {word2}<em style={{ fontStyle: 'italic', color: C.accent, fontWeight: 300 }}>.</em>
            </span>
          </div>

          {/* Tagline */}
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: C.text2, lineHeight: 1.5, letterSpacing: '0.01em', fontWeight: 400, marginBottom: 32, maxWidth: 420 }}>
            Bienvenido al sistema de gestión del bar. Identifíquese para acceder al mapa de mesas y comenzar su turno.
          </p>

          {/* Date with border-top hairline */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: C.text3,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              paddingTop: 20,
              borderTop: `1px solid ${C.line}`,
              display: 'inline-block',
              minWidth: 280,
            }}
          >
            {dateStr} · {timeStr}
          </div>
        </div>

        {/* Footer */}
        <div
          className="relative flex justify-between items-end"
          style={{ zIndex: 2, fontFamily: 'var(--font-mono)', fontSize: 10, color: C.text4, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500 }}
        >
          <div className="flex items-center gap-2">
            {/* Status dot with glow */}
            <span
              style={{
                width: 6, height: 6,
                borderRadius: '50%',
                background: C.green,
                boxShadow: `0 0 8px ${C.green}`,
                display: 'inline-block',
              }}
            />
            Sistema operativo
          </div>
          <span>Terminal 01 · Barra principal</span>
        </div>
      </div>

      {/* ══════════════════════════════════════
          RIGHT PANEL — keypad form
      ══════════════════════════════════════ */}
      <div
        className="flex-1 flex flex-col items-center justify-center overflow-y-auto relative"
        style={{ background: C.bg1, padding: '80px 88px' }}
      >
        {/* Mobile brand (visible below lg) */}
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <div
            className="flex items-center justify-center"
            style={{ width: 36, height: 36, borderRadius: 8, background: C.bg2, border: `1px solid ${C.line2}`, color: C.accent, fontFamily: 'var(--font-display)', fontSize: 20, fontStyle: 'italic' }}
          >
            B
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: C.text1 }}>
            Sistema <em style={{ color: C.accent }}>BarQuito</em>
          </span>
        </div>

        <div style={{ width: '100%', maxWidth: 380 }}>

          {/* Title + Heading */}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500, marginBottom: 12 }}>
            Acceso del personal
          </div>
          <div
            style={{ fontFamily: 'var(--font-display)', fontSize: 44, letterSpacing: '-0.025em', lineHeight: 1, fontWeight: 300, color: C.text1, marginBottom: 24 }}
          >
            Ingrese su <span style={{ color: C.accent }}>PIN</span>
          </div>

          {/* Nombre field */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.text4, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500, marginBottom: 8 }}>
              Nombre
            </div>
            <input
              ref={nombreRef}
              type="text"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              placeholder="Tu nombre"
              autoComplete="off"
              disabled={loginMutation.isPending}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${C.line2}`,
                color: C.text1,
                fontFamily: 'var(--font-body)',
                fontSize: 15,
                padding: '8px 0',
                outline: 'none',
                letterSpacing: '-0.005em',
              }}
              onFocus={e => { e.target.style.borderBottomColor = C.accent }}
              onBlur={e => { e.target.style.borderBottomColor = C.line2 }}
            />
          </div>

          {/* PIN display — 4 boxes */}
          <div
            className="flex gap-3.5"
            style={{
              marginBottom: 8,
              height: 64,
              alignItems: 'center',
              animation: shaking ? 'shake 0.4s ease-in-out' : undefined,
            }}
          >
            {[0, 1, 2, 3].map(i => {
              const filled = i < pin.length
              const active = i === pin.length && !shaking
              return (
                <div
                  key={i}
                  style={{
                    width: 56, height: 64,
                    borderRadius: 8,
                    background: filled ? C.bg3 : C.bg2,
                    border: `1px solid ${filled ? C.accentS : active ? C.accent : C.line}`,
                    display: 'grid',
                    placeItems: 'center',
                    position: 'relative',
                    transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  }}
                >
                  {filled && (
                    <div
                      style={{
                        width: 10, height: 10,
                        borderRadius: '50%',
                        background: C.accent,
                        animation: 'dotPop 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                      }}
                    />
                  )}
                  {/* Blinking cursor dot below active box */}
                  {active && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -8, left: '50%',
                        transform: 'translateX(-50%)',
                        width: 4, height: 4,
                        borderRadius: '50%',
                        background: C.accent,
                        animation: 'cursorBlink 1.2s ease-in-out infinite',
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Error */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13, color: C.red,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              minHeight: 20,
              marginBottom: 16,
            }}
          >
            {error}
          </div>

          {/* Keypad */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
              maxWidth: 380,
            }}
          >
            {KEYS.flat().map(k => {
              const isAction = k === 'clear' || k === 'del'
              const isPressed = pressed === k
              return (
                <button
                  key={k}
                  onClick={() => pressKey(k)}
                  disabled={loginMutation.isPending}
                  style={{
                    aspectRatio: '1.5',
                    background: isPressed ? C.bg4 : C.bg2,
                    border: `1px solid ${isPressed ? C.accent : C.line}`,
                    borderRadius: 8,
                    fontFamily: 'var(--font-mono)',
                    fontSize: isAction ? 10 : 22,
                    fontWeight: isAction ? 500 : 400,
                    color: isAction ? C.text3 : C.text1,
                    textTransform: isAction ? 'uppercase' : undefined,
                    letterSpacing: isAction ? '0.18em' : undefined,
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    transform: isPressed ? 'scale(0.96)' : undefined,
                    userSelect: 'none',
                    outline: 'none',
                    opacity: loginMutation.isPending ? 0.4 : 1,
                  }}
                  onMouseEnter={e => {
                    if (!isPressed) {
                      (e.currentTarget as HTMLElement).style.background = C.bg3
                      ;(e.currentTarget as HTMLElement).style.borderColor = C.line2
                    }
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = C.bg2
                    ;(e.currentTarget as HTMLElement).style.borderColor = C.line
                  }}
                >
                  {k === 'del' ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.text3} strokeWidth="1.5">
                      <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                      <line x1="18" y1="9" x2="13" y2="14" />
                      <line x1="13" y1="9" x2="18" y2="14" />
                    </svg>
                  ) : k === 'clear' ? (
                    'Limpiar'
                  ) : k}
                </button>
              )
            })}
          </div>

          {/* Hints */}
          <div
            style={{
              marginTop: 32,
              paddingTop: 20,
              borderTop: `1px solid ${C.line}`,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: C.text4,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              lineHeight: 1.8,
              fontWeight: 500,
            }}
          >
            <span style={{ display: 'block', marginBottom: 8, color: C.text3 }}>Pin de prueba</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span style={{ color: C.text3 }}>Mesero</span>
              {['1234', '5678'].map(p => (
                <code
                  key={p}
                  style={{ background: C.bg2, border: `1px solid ${C.line2}`, borderRadius: 4, padding: '3px 8px', color: C.text1, fontWeight: 500, marginRight: 4 }}
                >
                  {p}
                </code>
              ))}
              <span style={{ color: C.text3, marginLeft: 8 }}>Admin</span>
              <code style={{ background: C.bg2, border: `1px solid ${C.line2}`, borderRadius: 4, padding: '3px 8px', color: C.text1, fontWeight: 500 }}>
                0000
              </code>
            </div>
          </div>

          {/* Pending */}
          {loginMutation.isPending && (
            <p
              className="animate-pulse text-center mt-4"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.accent, textTransform: 'uppercase', letterSpacing: '0.2em' }}
            >
              Verificando…
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
