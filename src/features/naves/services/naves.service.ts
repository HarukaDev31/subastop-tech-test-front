import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Nave } from '../types/nave.types'

export const navesService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Nave>>(`/swapi/naves?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Nave>>(`/swapi/naves/${id}`),
}
