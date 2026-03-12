import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Personaje } from '../types/personaje.types'

export const personajesService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Personaje>>(`/swapi/personajes?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Personaje>>(`/swapi/personajes/${id}`),
}
