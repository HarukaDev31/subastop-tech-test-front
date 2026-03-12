import type {
  CreateEspecieLocal,
  UpdateEspecieLocal,
  StoreEspecieLocalPayload,
  UpdateEspecieLocalPayload,
} from '../types/especie-local.types'

export function toStoreEspecieLocalPayload(
  input: CreateEspecieLocal
): StoreEspecieLocalPayload {
  return {
    nombre: input.name,
    ...(input.designation != null && input.designation !== '' && { designacion: input.designation }),
    ...(input.classification != null && input.classification !== '' && { clasificacion: input.classification }),
    ...(input.average_height != null && input.average_height !== '' && { altura_promedio: input.average_height }),
    ...(input.skin_colors != null && input.skin_colors !== '' && { colores_piel: input.skin_colors }),
    ...(input.hair_colors != null && input.hair_colors !== '' && { colores_cabello: input.hair_colors }),
    ...(input.eye_colors != null && input.eye_colors !== '' && { colores_ojos: input.eye_colors }),
    ...(input.average_lifespan != null && input.average_lifespan !== '' && { esperanza_vida: input.average_lifespan }),
    ...(input.language != null && input.language !== '' && { idioma: input.language }),
    ...(input.homeworld_id != null && { planeta_natal_id: input.homeworld_id }),
    ...(input.film_ids?.length && { pelicula_ids: input.film_ids }),
  }
}

export function toUpdateEspecieLocalPayload(
  input: UpdateEspecieLocal
): UpdateEspecieLocalPayload {
  const payload: UpdateEspecieLocalPayload = {}
  if (input.name !== undefined) payload.nombre = input.name
  if (input.designation !== undefined) payload.designacion = input.designation ?? undefined
  if (input.classification !== undefined) payload.clasificacion = input.classification ?? undefined
  if (input.average_height !== undefined) payload.altura_promedio = input.average_height ?? undefined
  if (input.skin_colors !== undefined) payload.colores_piel = input.skin_colors ?? undefined
  if (input.hair_colors !== undefined) payload.colores_cabello = input.hair_colors ?? undefined
  if (input.eye_colors !== undefined) payload.colores_ojos = input.eye_colors ?? undefined
  if (input.average_lifespan !== undefined) payload.esperanza_vida = input.average_lifespan ?? undefined
  if (input.language !== undefined) payload.idioma = input.language ?? undefined
  if (input.homeworld_id !== undefined) payload.planeta_natal_id = input.homeworld_id ?? undefined
  if (input.film_ids !== undefined) payload.pelicula_ids = input.film_ids
  return payload
}
