import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/navbar.module.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/dashboard" className={styles.brand}>
          NETFLIX
        </Link>
        <div className={styles.right}>
          {user ? <span className={styles.user}>{user.email}</span> : null}
          <button
            type="button"
            className={styles.logout}
            onClick={() => {
              logout()
              navigate('/login', { replace: true })
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

