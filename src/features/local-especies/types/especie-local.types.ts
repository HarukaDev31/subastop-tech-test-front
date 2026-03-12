/** GET response — single source of truth (English), aligned with SWAPI structure */
export interface EspecieLocal {
  id: number
  name: string
  classification: string | null
  designation: string | null
  average_height: string | null
  skin_colors: string | null
  hair_colors: string | null
  eye_colors: string | null
  average_lifespan: string | null
  language: string | null
  homeworld?: { id: number; name: string } | null
  people?: { id: number; name: string }[]
  films?: { id: number; title: string }[]
  created_at?: string
  updated_at?: string
}

/** Create payload derived from GET (English) */
export type CreateEspecieLocal = Required<Pick<EspecieLocal, 'name'>> &
  Partial<
    Omit<
      EspecieLocal,
      'id' | 'created_at' | 'updated_at' | 'homeworld' | 'people' | 'films'
    >
  > & {
    homeworld_id?: number
    film_ids?: number[]
  }

/** Update payload */
export type UpdateEspecieLocal = Partial<CreateEspecieLocal>

/** API request body (Spanish) — backend contract */
export interface StoreEspecieLocalPayload {
  nombre: string
  designacion?: string
  clasificacion?: string
  altura_promedio?: string
  colores_piel?: string
  colores_cabello?: string
  colores_ojos?: string
  esperanza_vida?: string
  idioma?: string
  planeta_natal_id?: number
  pelicula_ids?: number[]
}

export type UpdateEspecieLocalPayload = Partial<StoreEspecieLocalPayload>
