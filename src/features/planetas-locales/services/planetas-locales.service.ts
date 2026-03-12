import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { PlanetaLocal, CreatePlanetaLocal, UpdatePlanetaLocal } from '../types/planeta-local.types'
import { toStorePlanetaLocalPayload, toUpdatePlanetaLocalPayload } from '../lib/map-planeta-local-to-api'

export const planetasLocalesService = {
  getAll: (pagina = 1, nombre?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (nombre) params.set('nombre', nombre)
    return apiClient.get<PaginatedResponse<PlanetaLocal>>(`/planetas?${params}`, { signal })
  },

  getById: (id: number) =>
    apiClient.get<ApiResponse<PlanetaLocal>>(`/planetas/${id}`),

  create: (payload: CreatePlanetaLocal) =>
    apiClient.post<ApiResponse<PlanetaLocal>>('/planetas', toStorePlanetaLocalPayload(payload)),

  update: (id: number, payload: UpdatePlanetaLocal) =>
    apiClient.put<ApiResponse<PlanetaLocal>>(`/planetas/${id}`, toUpdatePlanetaLocalPayload(payload)),

  remove: (id: number) =>
    apiClient.delete<void>(`/planetas/${id}`),
}
