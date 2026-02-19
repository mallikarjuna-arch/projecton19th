import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/auth.module.css'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const e = email.trim()
    if (!e) return 'Email is required.'
    if (!isValidEmail(e)) return 'Enter a valid email address.'
    if (!password) return 'Password is required.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    if (confirmPassword !== password) return 'Passwords do not match.'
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
      const result = signup(email, password)
      if (!result.ok) {
        setFormError(result.message)
        return
      }
      navigate('/dashboard', { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} />
      <main className={styles.card} aria-label="Sign up">
        <h1 className={styles.title}>Create Account</h1>
        <p className={styles.subtitle}>This is a demo—credentials are stored locally.</p>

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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              disabled={submitting}
            />
          </label>

          <label className={styles.label}>
            Confirm password
            <input
              className={styles.input}
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              disabled={submitting}
            />
          </label>

          {formError ? (
            <div className={styles.error} role="alert">
              {formError}
            </div>
          ) : null}

          <button className={styles.primaryButton} type="submit" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create Account'}
          </button>
        </form>

        <div className={styles.footer}>
          <span>Already have an account?</span> <Link to="/login">Sign in</Link>
        </div>
      </main>
    </div>
  )
}

