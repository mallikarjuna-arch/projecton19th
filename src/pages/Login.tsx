import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/auth.module.css'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = useMemo(() => {
    const from = (location.state as { from?: string } | null)?.from
    return typeof from === 'string' && from.startsWith('/') ? from : '/dashboard'
  }, [location.state])

  function validate() {
    if (!email.trim()) return 'Email is required.'
    if (!isValidEmail(email.trim())) return 'Enter a valid email address.'
    if (!password) return 'Password is required.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    return null
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError(null)

    const msg = validate()
    if (msg) {
      setFormError(msg)
      return
    }

    setSubmitting(true)
    try {
      const result = login(email, password)
      if (!result.ok) {
        setFormError(result.message)
        return
      }
      navigate(redirectTo, { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} />
      <main className={styles.card} aria-label="Login">
        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.subtitle}>Demo auth via localStorage (no backend yet).</p>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={submitting}
            />
          </label>

          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={submitting}
            />
          </label>

          {formError ? (
            <div className={styles.error} role="alert">
              {formError}
            </div>
          ) : null}

          <button className={styles.primaryButton} type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className={styles.footer}>
          <span>New to Netflix?</span> <Link to="/signup">Create an account</Link>
        </div>
      </main>
    </div>
  )
}

