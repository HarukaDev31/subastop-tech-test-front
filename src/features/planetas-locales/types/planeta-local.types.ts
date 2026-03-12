/** GET response — single source of truth (English) */
export interface HabitanteLocal {
  id: number
  name: string
  planet_id: number
  species_id?: number | null
  created_at?: string
  updated_at?: string
}

/** GET response */
export interface PlanetaLocal {
  id: number
  name: string
  climate: string | null
  terrain: string | null
  diameter: number | null
  population: number | null
  rotation_period: number | null
  orbital_period: number | null
  gravity: string | null
  surface_water: number | null
  inhabitants?: HabitanteLocal[]
  inhabitants_count?: number
  created_at: string
  updated_at: string
}

/** Create payload derived from GET (English) — for form state */
export type CreatePlanetaLocal = Required<Pick<PlanetaLocal, 'name'>> &
  Partial<
    Omit<
      PlanetaLocal,
      'id' | 'name' | 'created_at' | 'updated_at' | 'inhabitants' | 'inhabitants_count'
    >
  > & {
    inhabitants?: Array<{
      name: string
      height?: number
      mass?: number
      hair_color?: string
      skin_color?: string
      eye_color?: string
      birth_year?: string
      gender?: string
    }>
  }

/** Update payload: partial create, exclude nested inhabitants for simplicity */
export type UpdatePlanetaLocal = Partial<
  Omit<CreatePlanetaLocal, 'inhabitants'>
>

/** API request body (Spanish) — backend contract */
export interface StorePlanetaLocalPayload {
  nombre: string
  clima?: string
  terreno?: string
  diametro?: number
  poblacion?: number
  periodo_rotacion?: number
  periodo_orbital?: number
  gravedad?: string
  agua_superficial?: string
  habitantes?: Array<{
    nombre: string
    altura?: number
    masa?: number
    color_cabello?: string
    color_piel?: string
    color_ojos?: string
    anio_nacimiento?: string
    genero?: string
  }>
}

export type UpdatePlanetaLocalPayload = Partial<
  Omit<StorePlanetaLocalPayload, 'habitantes'>
>
