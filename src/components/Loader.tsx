import styles from '../styles/loader.module.css'

export default function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <div className={styles.label}>{label}</div>
    </div>
  )
}

