import type {
  CreateHabitanteLocal,
  UpdateHabitanteLocal,
  StoreHabitanteLocalPayload,
  UpdateHabitanteLocalPayload,
} from '../types/habitante-local.types'

export function toStoreHabitanteLocalPayload(
  input: CreateHabitanteLocal
): StoreHabitanteLocalPayload {
  return {
    planeta_id: input.planet_id,
    nombre: input.name,
    ...(input.species_id != null && input.species_id !== null && { especie_id: input.species_id }),
    ...(input.height != null && { altura: input.height }),
    ...(input.mass != null && { masa: input.mass }),
    ...(input.hair_color != null && input.hair_color !== '' && { color_cabello: input.hair_color }),
    ...(input.skin_color != null && input.skin_color !== '' && { color_piel: input.skin_color }),
    ...(input.eye_color != null && input.eye_color !== '' && { color_ojos: input.eye_color }),
    ...(input.birth_year != null && input.birth_year !== '' && { anio_nacimiento: input.birth_year }),
    ...(input.gender != null && input.gender !== '' && { genero: input.gender }),
  }
}

export function toUpdateHabitanteLocalPayload(
  input: UpdateHabitanteLocal
): UpdateHabitanteLocalPayload {
  const payload: UpdateHabitanteLocalPayload = {}
  if (input.planet_id !== undefined) payload.planeta_id = input.planet_id
  if (input.name !== undefined) payload.nombre = input.name
  if (input.species_id !== undefined) payload.especie_id = input.species_id ?? undefined
  if (input.height !== undefined) payload.altura = input.height ?? undefined
  if (input.mass !== undefined) payload.masa = input.mass ?? undefined
  if (input.hair_color !== undefined) payload.color_cabello = input.hair_color ?? undefined
  if (input.skin_color !== undefined) payload.color_piel = input.skin_color ?? undefined
  if (input.eye_color !== undefined) payload.color_ojos = input.eye_color ?? undefined
  if (input.birth_year !== undefined) payload.anio_nacimiento = input.birth_year ?? undefined
  if (input.gender !== undefined) payload.genero = (input.gender && input.gender !== '') ? input.gender : null
  return payload
}
