import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { NaveLocal, CreateNaveLocal, UpdateNaveLocal } from '../types/nave-local.types'
import { toStoreNaveLocalPayload, toUpdateNaveLocalPayload } from '../lib/map-nave-local-to-api'

export const navesLocalService = {
  getAll: (pagina = 1, nombre?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (nombre) params.set('nombre', nombre)
    return apiClient.get<PaginatedResponse<NaveLocal>>(`/naves?${params}`, { signal })
  },
  getById: (id: number) => apiClient.get<ApiResponse<NaveLocal>>(`/naves/${id}`),
  create: (payload: CreateNaveLocal) =>
    apiClient.post<ApiResponse<NaveLocal>>('/naves', toStoreNaveLocalPayload(payload)),
  update: (id: number, payload: UpdateNaveLocal) =>
    apiClient.put<ApiResponse<NaveLocal>>(`/naves/${id}`, toUpdateNaveLocalPayload(payload)),
  remove: (id: number) => apiClient.delete<void>(`/naves/${id}`),
}
