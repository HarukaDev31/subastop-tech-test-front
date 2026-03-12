/** GET response — single source of truth (English), aligned with SWAPI structure */
export interface NaveLocal {
  id: number
  name: string
  model: string | null
  manufacturer: string | null
  cost_in_credits: string | null
  length: number | null
  max_atmosphering_speed: string | null
  crew: string | null
  passengers: string | null
  cargo_capacity: number | null
  consumables: string | null
  hyperdrive_rating: string | null
  mglt: string | null
  starship_class: string | null
  films?: { id: number; title: string }[]
  pilots?: { id: number; name: string }[]
  created_at?: string
  updated_at?: string
}

/** Create payload derived from GET (English) */
export type CreateNaveLocal = Required<Pick<NaveLocal, 'name'>> &
  Partial<
    Omit<
      NaveLocal,
      'id' | 'created_at' | 'updated_at' | 'films' | 'pilots'
    >
  > & {
    film_ids?: number[]
    pilot_ids?: number[]
  }

/** Update payload */
export type UpdateNaveLocal = Partial<CreateNaveLocal>

/** API request body (Spanish) — backend contract */
export interface StoreNaveLocalPayload {
  nombre: string
  modelo?: string
  fabricante?: string
  clase_nave?: string
  longitud?: number
  capacidad_carga?: number
  costo_creditos?: string
  velocidad_maxima_atmosfera?: string
  tripulacion?: string
  pasajeros?: string
  consumibles?: string
  clasificacion_hiperimpulsor?: string
  mglt?: string
  piloto_ids?: number[]
  pelicula_ids?: number[]
}

export type UpdateNaveLocalPayload = Partial<StoreNaveLocalPayload>
