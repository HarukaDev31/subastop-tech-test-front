import type {
  CreateNaveLocal,
  UpdateNaveLocal,
  StoreNaveLocalPayload,
  UpdateNaveLocalPayload,
} from '../types/nave-local.types'

export function toStoreNaveLocalPayload(input: CreateNaveLocal): StoreNaveLocalPayload {
  return {
    nombre: input.name,
    ...(input.model != null && input.model !== '' && { modelo: input.model }),
    ...(input.manufacturer != null && input.manufacturer !== '' && { fabricante: input.manufacturer }),
    ...(input.starship_class != null && input.starship_class !== '' && { clase_nave: input.starship_class }),
    ...(input.length != null && { longitud: input.length }),
    ...(input.cargo_capacity != null && { capacidad_carga: input.cargo_capacity }),
    ...(input.cost_in_credits != null && input.cost_in_credits !== '' && { costo_creditos: input.cost_in_credits }),
    ...(input.max_atmosphering_speed != null && input.max_atmosphering_speed !== '' && { velocidad_maxima_atmosfera: input.max_atmosphering_speed }),
    ...(input.crew != null && input.crew !== '' && { tripulacion: input.crew }),
    ...(input.passengers != null && input.passengers !== '' && { pasajeros: input.passengers }),
    ...(input.consumables != null && input.consumables !== '' && { consumibles: input.consumables }),
    ...(input.hyperdrive_rating != null && input.hyperdrive_rating !== '' && { clasificacion_hiperimpulsor: input.hyperdrive_rating }),
    ...(input.mglt != null && input.mglt !== '' && { mglt: input.mglt }),
    ...(input.pilot_ids?.length && { piloto_ids: input.pilot_ids }),
    ...(input.film_ids?.length && { pelicula_ids: input.film_ids }),
  }
}

export function toUpdateNaveLocalPayload(input: UpdateNaveLocal): UpdateNaveLocalPayload {
  const payload: UpdateNaveLocalPayload = {}
  if (input.name !== undefined) payload.nombre = input.name
  if (input.model !== undefined) payload.modelo = input.model ?? undefined
  if (input.manufacturer !== undefined) payload.fabricante = input.manufacturer ?? undefined
  if (input.starship_class !== undefined) payload.clase_nave = input.starship_class ?? undefined
  if (input.length !== undefined) payload.longitud = input.length ?? undefined
  if (input.cargo_capacity !== undefined) payload.capacidad_carga = input.cargo_capacity ?? undefined
  if (input.cost_in_credits !== undefined) payload.costo_creditos = input.cost_in_credits ?? undefined
  if (input.max_atmosphering_speed !== undefined) payload.velocidad_maxima_atmosfera = input.max_atmosphering_speed ?? undefined
  if (input.crew !== undefined) payload.tripulacion = input.crew ?? undefined
  if (input.passengers !== undefined) payload.pasajeros = input.passengers ?? undefined
  if (input.consumables !== undefined) payload.consumibles = input.consumables ?? undefined
  if (input.hyperdrive_rating !== undefined) payload.clasificacion_hiperimpulsor = input.hyperdrive_rating ?? undefined
  if (input.mglt !== undefined) payload.mglt = input.mglt ?? undefined
  if (input.pilot_ids !== undefined) payload.piloto_ids = input.pilot_ids
  if (input.film_ids !== undefined) payload.pelicula_ids = input.film_ids
  return payload
}
