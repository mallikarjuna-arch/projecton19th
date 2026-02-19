import type { Movie } from '../components/MovieCard'

const OMDB_BASE_URL = 'https://www.omdbapi.com/'
const OMDB_API_KEY = 'd0e73ea'

type OmdbSearchResponse =
  | {
      Response: 'True'
      Search: Movie[]
      totalResults: string
    }
  | {
      Response: 'False'
      Error: string
    }

export async function searchMovies(query: string, signal?: AbortSignal): Promise<Movie[]> {
  const q = query.trim()
  if (!q) return []

  const url = new URL(OMDB_BASE_URL)
  url.searchParams.set('apikey', OMDB_API_KEY)
  url.searchParams.set('s', q)

  const res = await fetch(url.toString(), { signal })
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`)
  }

  const data = (await res.json()) as OmdbSearchResponse
  if (data.Response === 'False') {
    throw new Error(data.Error || 'OMDB request failed')
  }

  return data.Search ?? []
}

