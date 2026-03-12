/** GET response — single source of truth (English) */
export interface HabitanteLocal {
  id: number
  name: string
  planet_id: number
  species_id: number | null
  height: number | null
  mass: number | null
  hair_color: string | null
  skin_color: string | null
  eye_color: string | null
  birth_year: string | null
  gender: string | null
  planet?: { id: number; name: string }
  species?: { id: number; name: string } | null
  starships?: { id: number; name: string }[]
  created_at?: string
  updated_at?: string
}

/** Create payload derived from GET (English) */
export type CreateHabitanteLocal = Required<
  Pick<HabitanteLocal, 'name' | 'planet_id'>
> &
  Partial<
    Omit<
      HabitanteLocal,
      'id' | 'created_at' | 'updated_at' | 'planet' | 'species' | 'starships'
    >
  >

/** Update payload */
export type UpdateHabitanteLocal = Partial<CreateHabitanteLocal>

/** API request body (Spanish) — backend contract */
export interface StoreHabitanteLocalPayload {
  planeta_id: number
  nombre: string
  especie_id?: number
  altura?: number
  masa?: number
  color_cabello?: string
  color_piel?: string
  color_ojos?: string
  anio_nacimiento?: string
  genero?: string
}

export interface UpdateHabitanteLocalPayload
  extends Omit<Partial<StoreHabitanteLocalPayload>, 'genero'> {
  /** null para limpiar el género en edición */
  genero?: string | null
}
