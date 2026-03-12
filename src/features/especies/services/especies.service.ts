import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Especie } from '../types/especie.types'

export const especiesService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Especie>>(`/swapi/especies?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Especie>>(`/swapi/especies/${id}`),
}
