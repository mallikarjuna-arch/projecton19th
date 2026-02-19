import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import MovieCard, { type Movie } from '../components/MovieCard'
import Loader from '../components/Loader'
import Navbar from '../components/Navbar'
import { searchMovies } from '../services/omdb'
import styles from '../styles/dashboard.module.css'

const DEFAULT_QUERY = 'batman'

export default function Dashboard() {
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const abortRef = useRef<AbortController | null>(null)

  const trimmedQuery = useMemo(() => query.trim(), [query])

  async function runSearch(q: string) {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError(null)
    try {
      const results = await searchMovies(q, controller.signal)
      setMovies(results)
    } catch (e) {
      if ((e as { name?: string }).name === 'AbortError') return
      setMovies([])
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void runSearch(DEFAULT_QUERY)
    return () => abortRef.current?.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!trimmedQuery) {
      setMovies([])
      setError('Type a movie name to search.')
      return
    }
    void runSearch(trimmedQuery)
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.h1}>Search Movies</h1>
          <p className={styles.p}>Powered by OMDB. Try “Inception”, “Avatar”, “Spider-Man”.</p>

          <form className={styles.search} onSubmit={onSubmit}>
            <input
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by movie name…"
              aria-label="Search movies"
            />
            <button className={styles.searchButton} type="submit" disabled={loading}>
              Search
            </button>
          </form>
        </section>

        <section className={styles.results} aria-label="Search results">
          {loading ? <Loader label="Fetching movies…" /> : null}

          {!loading && error ? (
            <div className={styles.error} role="alert">
              {error}
            </div>
          ) : null}

          {!loading && !error && movies.length === 0 ? (
            <div className={styles.empty}>No results. Try a different search.</div>
          ) : null}

          <div className={styles.grid}>
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

