import styles from '../styles/movieCard.module.css'

export type Movie = {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const posterOk = movie.Poster && movie.Poster !== 'N/A'

  return (
    <article className={styles.card}>
      <div className={styles.poster}>
        {posterOk ? (
          <img src={movie.Poster} alt={`${movie.Title} poster`} loading="lazy" />
        ) : (
          <div className={styles.posterFallback} aria-label="No poster available">
            No Poster
          </div>
        )}
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title} title={movie.Title}>
          {movie.Title}
        </h3>
        <div className={styles.sub}>
          <span>{movie.Year}</span>
          <span className={styles.dot} aria-hidden="true">
            •
          </span>
          <span className={styles.type}>{movie.Type}</span>
        </div>
      </div>
    </article>
  )
}

