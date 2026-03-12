import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Vehiculo } from '../types/vehiculo.types'

export const vehiculosService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Vehiculo>>(`/swapi/vehiculos?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Vehiculo>>(`/swapi/vehiculos/${id}`),
}
