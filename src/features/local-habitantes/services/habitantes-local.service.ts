import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { HabitanteLocal, CreateHabitanteLocal, UpdateHabitanteLocal } from '../types/habitante-local.types'
import { toStoreHabitanteLocalPayload, toUpdateHabitanteLocalPayload } from '../lib/map-habitante-local-to-api'

export const habitantesLocalService = {
  getAll: (pagina = 1, nombre?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (nombre) params.set('nombre', nombre)
    return apiClient.get<PaginatedResponse<HabitanteLocal>>(`/habitantes?${params}`, { signal })
  },
  getById: (id: number) => apiClient.get<ApiResponse<HabitanteLocal>>(`/habitantes/${id}`),
  create: (payload: CreateHabitanteLocal) =>
    apiClient.post<ApiResponse<HabitanteLocal>>('/habitantes', toStoreHabitanteLocalPayload(payload)),
  update: (id: number, payload: UpdateHabitanteLocal) =>
    apiClient.put<ApiResponse<HabitanteLocal>>(`/habitantes/${id}`, toUpdateHabitanteLocalPayload(payload)),
  remove: (id: number) => apiClient.delete<void>(`/habitantes/${id}`),
}
