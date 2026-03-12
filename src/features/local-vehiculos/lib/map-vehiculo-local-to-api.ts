import type {
  CreateVehiculoLocal,
  UpdateVehiculoLocal,
  StoreVehiculoLocalPayload,
  UpdateVehiculoLocalPayload,
} from '../types/vehiculo-local.types'

export function toStoreVehiculoLocalPayload(
  input: CreateVehiculoLocal
): StoreVehiculoLocalPayload {
  return {
    nombre: input.name,
    ...(input.model != null && input.model !== '' && { modelo: input.model }),
    ...(input.manufacturer != null && input.manufacturer !== '' && { fabricante: input.manufacturer }),
    ...(input.vehicle_class != null && input.vehicle_class !== '' && { clase_vehiculo: input.vehicle_class }),
    ...(input.length != null && { longitud: input.length }),
    ...(input.cost_in_credits != null && input.cost_in_credits !== '' && { costo_creditos: input.cost_in_credits }),
    ...(input.max_atmosphering_speed != null && input.max_atmosphering_speed !== '' && { velocidad_maxima: input.max_atmosphering_speed }),
    ...(input.crew != null && input.crew !== '' && { tripulacion: input.crew }),
    ...(input.passengers != null && input.passengers !== '' && { pasajeros: input.passengers }),
    ...(input.cargo_capacity != null && input.cargo_capacity !== '' && { capacidad_carga: input.cargo_capacity }),
    ...(input.consumables != null && input.consumables !== '' && { consumibles: input.consumables }),
    ...(input.film_ids?.length && { pelicula_ids: input.film_ids }),
  }
}

export function toUpdateVehiculoLocalPayload(
  input: UpdateVehiculoLocal
): UpdateVehiculoLocalPayload {
  const payload: UpdateVehiculoLocalPayload = {}
  if (input.name !== undefined) payload.nombre = input.name
  if (input.model !== undefined) payload.modelo = input.model ?? undefined
  if (input.manufacturer !== undefined) payload.fabricante = input.manufacturer ?? undefined
  if (input.vehicle_class !== undefined) payload.clase_vehiculo = input.vehicle_class ?? undefined
  if (input.length !== undefined) payload.longitud = input.length ?? undefined
  if (input.cost_in_credits !== undefined) payload.costo_creditos = input.cost_in_credits ?? undefined
  if (input.max_atmosphering_speed !== undefined) payload.velocidad_maxima = input.max_atmosphering_speed ?? undefined
  if (input.crew !== undefined) payload.tripulacion = input.crew ?? undefined
  if (input.passengers !== undefined) payload.pasajeros = input.passengers ?? undefined
  if (input.cargo_capacity !== undefined) payload.capacidad_carga = input.cargo_capacity ?? undefined
  if (input.consumables !== undefined) payload.consumibles = input.consumables ?? undefined
  if (input.film_ids !== undefined) payload.pelicula_ids = input.film_ids
  return payload
}
