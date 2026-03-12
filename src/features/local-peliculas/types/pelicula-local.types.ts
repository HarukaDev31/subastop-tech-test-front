/** GET response — single source of truth (English), aligned with SWAPI structure */
export interface PeliculaLocal {
  id: number
  title: string
  episode_id: number
  opening_crawl: string | null
  director: string
  producer: string | null
  release_date: string | null
  planets?: { id: number; name: string }[]
  starships?: { id: number; name: string }[]
  vehicles?: { id: number; name: string }[]
  species?: { id: number; name: string }[]
  created_at?: string
  updated_at?: string
}

/** Create payload derived from GET (English) */
export type CreatePeliculaLocal = Required<
  Pick<PeliculaLocal, 'title' | 'episode_id' | 'director'>
> &
  Partial<
    Pick<
      PeliculaLocal,
      'opening_crawl' | 'producer' | 'release_date'
    >
  > & {
    planet_ids?: number[]
    starship_ids?: number[]
    vehicle_ids?: number[]
    species_ids?: number[]
  }

/** Update payload */
export type UpdatePeliculaLocal = Partial<CreatePeliculaLocal>

/** API request body (Spanish) — backend contract */
export interface StorePeliculaLocalPayload {
  titulo: string
  episodio_id: number
  texto_apertura?: string
  director: string
  productor?: string
  fecha_estreno?: string
  planeta_ids?: number[]
  nave_ids?: number[]
  vehiculo_ids?: number[]
  especie_ids?: number[]
}

export type UpdatePeliculaLocalPayload = Partial<StorePeliculaLocalPayload>
