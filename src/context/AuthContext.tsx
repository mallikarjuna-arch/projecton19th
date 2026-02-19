import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Demo-only auth: stores users/session in localStorage (not secure; no backend).
type StoredUser = {
  email: string
  password: string
  createdAt: string
}

type AuthUser = {
  email: string
}

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  signup: (email: string, password: string) => { ok: true } | { ok: false; message: string }
  login: (email: string, password: string) => { ok: true } | { ok: false; message: string }
  logout: () => void
}

const USERS_KEY = 'nf_demo_users_v1'
const SESSION_KEY = 'nf_demo_session_v1'

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

function loadUsers(): StoredUser[] {
  const parsed = safeJsonParse<StoredUser[]>(localStorage.getItem(USERS_KEY))
  return Array.isArray(parsed) ? parsed : []
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession(): AuthUser | null {
  const parsed = safeJsonParse<AuthUser>(localStorage.getItem(SESSION_KEY))
  if (!parsed?.email) return null
  return { email: parsed.email }
}

function saveSession(user: AuthUser) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    setUser(loadSession())
  }, [])

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      isAuthenticated: Boolean(user),
      signup: (email: string, password: string) => {
        const users = loadUsers()
        const normalizedEmail = email.trim().toLowerCase()
        if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
          return { ok: false, message: 'An account with this email already exists.' }
        }

        const newUser: StoredUser = {
          email: normalizedEmail,
          password,
          createdAt: new Date().toISOString(),
        }

        saveUsers([newUser, ...users])
        saveSession({ email: normalizedEmail })
        setUser({ email: normalizedEmail })
        return { ok: true }
      },
      login: (email: string, password: string) => {
        const users = loadUsers()
        const normalizedEmail = email.trim().toLowerCase()
        const match = users.find((u) => u.email.toLowerCase() === normalizedEmail)
        if (!match || match.password !== password) {
          return { ok: false, message: 'Invalid email or password.' }
        }

        saveSession({ email: normalizedEmail })
        setUser({ email: normalizedEmail })
        return { ok: true }
      },
      logout: () => {
        clearSession()
        setUser(null)
      },
    }
  }, [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

