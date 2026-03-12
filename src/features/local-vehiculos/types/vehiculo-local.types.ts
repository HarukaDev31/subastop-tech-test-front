/** GET response — single source of truth (English), aligned with SWAPI structure */
export interface VehiculoLocal {
  id: number
  name: string
  model: string | null
  manufacturer: string | null
  cost_in_credits: string | null
  length: number | null
  max_atmosphering_speed: string | null
  crew: string | null
  passengers: string | null
  cargo_capacity: string | null
  consumables: string | null
  vehicle_class: string | null
  films?: { id: number; title: string }[]
  created_at?: string
  updated_at?: string
}

/** Create payload derived from GET (English) */
export type CreateVehiculoLocal = Required<Pick<VehiculoLocal, 'name'>> &
  Partial<
    Omit<VehiculoLocal, 'id' | 'created_at' | 'updated_at' | 'films'>
  > & {
    film_ids?: number[]
  }

/** Update payload */
export type UpdateVehiculoLocal = Partial<CreateVehiculoLocal>

/** API request body (Spanish) — backend contract */
export interface StoreVehiculoLocalPayload {
  nombre: string
  modelo?: string
  fabricante?: string
  clase_vehiculo?: string
  longitud?: number
  costo_creditos?: string
  velocidad_maxima?: string
  tripulacion?: string
  pasajeros?: string
  capacidad_carga?: string
  consumibles?: string
  pelicula_ids?: number[]
}

export type UpdateVehiculoLocalPayload = Partial<StoreVehiculoLocalPayload>
