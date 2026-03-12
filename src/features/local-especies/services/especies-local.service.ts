import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { EspecieLocal, CreateEspecieLocal, UpdateEspecieLocal } from '../types/especie-local.types'
import { toStoreEspecieLocalPayload, toUpdateEspecieLocalPayload } from '../lib/map-especie-local-to-api'

export const especiesLocalService = {
  getAll: (pagina = 1, nombre?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (nombre) params.set('nombre', nombre)
    return apiClient.get<PaginatedResponse<EspecieLocal>>(`/especies?${params}`, { signal })
  },
  getById: (id: number) => apiClient.get<ApiResponse<EspecieLocal>>(`/especies/${id}`),
  create: (payload: CreateEspecieLocal) =>
    apiClient.post<ApiResponse<EspecieLocal>>('/especies', toStoreEspecieLocalPayload(payload)),
  update: (id: number, payload: UpdateEspecieLocal) =>
    apiClient.put<ApiResponse<EspecieLocal>>(`/especies/${id}`, toUpdateEspecieLocalPayload(payload)),
  remove: (id: number) => apiClient.delete<void>(`/especies/${id}`),
}
