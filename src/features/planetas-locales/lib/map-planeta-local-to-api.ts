import type {
  CreatePlanetaLocal,
  UpdatePlanetaLocal,
  StorePlanetaLocalPayload,
  UpdatePlanetaLocalPayload,
} from '../types/planeta-local.types'

export function toStorePlanetaLocalPayload(
  input: CreatePlanetaLocal
): StorePlanetaLocalPayload {
  const payload: StorePlanetaLocalPayload = {
    nombre: input.name,
  }
  if (input.climate != null && input.climate !== '') payload.clima = input.climate
  if (input.terrain != null && input.terrain !== '') payload.terreno = input.terrain
  if (input.diameter != null) payload.diametro = input.diameter
  if (input.population != null) payload.poblacion = input.population
  if (input.rotation_period != null) payload.periodo_rotacion = input.rotation_period
  if (input.orbital_period != null) payload.periodo_orbital = input.orbital_period
  if (input.gravity != null && input.gravity !== '') payload.gravedad = input.gravity
  if (input.surface_water != null) payload.agua_superficial = String(input.surface_water)
  if (input.inhabitants?.length) {
    payload.habitantes = input.inhabitants.map((h) => ({
      nombre: h.name,
      ...(h.height != null && { altura: h.height }),
      ...(h.mass != null && { masa: h.mass }),
      ...(h.hair_color && { color_cabello: h.hair_color }),
      ...(h.skin_color && { color_piel: h.skin_color }),
      ...(h.eye_color && { color_ojos: h.eye_color }),
      ...(h.birth_year && { anio_nacimiento: h.birth_year }),
      ...(h.gender && { genero: h.gender }),
    }))
  }
  return payload
}

export function toUpdatePlanetaLocalPayload(
  input: UpdatePlanetaLocal
): UpdatePlanetaLocalPayload {
  const payload: UpdatePlanetaLocalPayload = {}
  if (input.name !== undefined) payload.nombre = input.name
  if (input.climate !== undefined) payload.clima = input.climate ?? undefined
  if (input.terrain !== undefined) payload.terreno = input.terrain ?? undefined
  if (input.diameter !== undefined) payload.diametro = input.diameter ?? undefined
  if (input.population !== undefined) payload.poblacion = input.population ?? undefined
  if (input.rotation_period !== undefined) payload.periodo_rotacion = input.rotation_period ?? undefined
  if (input.orbital_period !== undefined) payload.periodo_orbital = input.orbital_period ?? undefined
  if (input.gravity !== undefined) payload.gravedad = input.gravity ?? undefined
  if (input.surface_water !== undefined) payload.agua_superficial = input.surface_water != null ? String(input.surface_water) : undefined
  return payload
}
