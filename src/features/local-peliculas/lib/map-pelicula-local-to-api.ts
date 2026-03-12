import type {
  CreatePeliculaLocal,
  UpdatePeliculaLocal,
  StorePeliculaLocalPayload,
  UpdatePeliculaLocalPayload,
} from '../types/pelicula-local.types'

export function toStorePeliculaLocalPayload(
  input: CreatePeliculaLocal
): StorePeliculaLocalPayload {
  return {
    titulo: input.title,
    episodio_id: input.episode_id,
    director: input.director,
    ...(input.opening_crawl != null && input.opening_crawl !== '' && { texto_apertura: input.opening_crawl }),
    ...(input.producer != null && input.producer !== '' && { productor: input.producer }),
    ...(input.release_date && { fecha_estreno: input.release_date }),
    ...(input.planet_ids?.length && { planeta_ids: input.planet_ids }),
    ...(input.starship_ids?.length && { nave_ids: input.starship_ids }),
    ...(input.vehicle_ids?.length && { vehiculo_ids: input.vehicle_ids }),
    ...(input.species_ids?.length && { especie_ids: input.species_ids }),
  }
}

export function toUpdatePeliculaLocalPayload(
  input: UpdatePeliculaLocal
): UpdatePeliculaLocalPayload {
  const payload: UpdatePeliculaLocalPayload = {}
  if (input.title !== undefined) payload.titulo = input.title
  if (input.episode_id !== undefined) payload.episodio_id = input.episode_id
  if (input.director !== undefined) payload.director = input.director
  if (input.opening_crawl !== undefined) payload.texto_apertura = input.opening_crawl ?? undefined
  if (input.producer !== undefined) payload.productor = input.producer ?? undefined
  if (input.release_date !== undefined) payload.fecha_estreno = input.release_date ?? undefined
  if (input.planet_ids !== undefined) payload.planeta_ids = input.planet_ids
  if (input.starship_ids !== undefined) payload.nave_ids = input.starship_ids
  if (input.vehicle_ids !== undefined) payload.vehiculo_ids = input.vehicle_ids
  if (input.species_ids !== undefined) payload.especie_ids = input.species_ids
  return payload
}
