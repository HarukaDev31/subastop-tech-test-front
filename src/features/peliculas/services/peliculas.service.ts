import { apiClient } from '@/shared/lib/api-client'
import type { SwapiPaginatedResponse, SwapiResponse } from '@/shared/types/api.types'
import type { Pelicula } from '../types/pelicula.types'

export const peliculasService = {
  getAll: (pagina = 1) =>
    apiClient.get<SwapiPaginatedResponse<Pelicula>>(`/swapi/peliculas?pagina=${pagina}`),

  getById: (id: number) =>
    apiClient.get<SwapiResponse<Pelicula>>(`/swapi/peliculas/${id}`),
}
