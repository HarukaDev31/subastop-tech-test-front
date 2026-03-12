import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Planeta } from '../types/planeta.types'

export const planetasService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Planeta>>(`/swapi/planetas?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Planeta>>(`/swapi/planetas/${id}`),
}
