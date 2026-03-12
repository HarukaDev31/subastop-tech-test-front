import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { VehiculoLocal, CreateVehiculoLocal, UpdateVehiculoLocal } from '../types/vehiculo-local.types'
import { toStoreVehiculoLocalPayload, toUpdateVehiculoLocalPayload } from '../lib/map-vehiculo-local-to-api'

export const vehiculosLocalService = {
  getAll: (pagina = 1, nombre?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (nombre) params.set('nombre', nombre)
    return apiClient.get<PaginatedResponse<VehiculoLocal>>(`/vehiculos?${params}`, { signal })
  },
  getById: (id: number) => apiClient.get<ApiResponse<VehiculoLocal>>(`/vehiculos/${id}`),
  create: (payload: CreateVehiculoLocal) =>
    apiClient.post<ApiResponse<VehiculoLocal>>('/vehiculos', toStoreVehiculoLocalPayload(payload)),
  update: (id: number, payload: UpdateVehiculoLocal) =>
    apiClient.put<ApiResponse<VehiculoLocal>>(`/vehiculos/${id}`, toUpdateVehiculoLocalPayload(payload)),
  remove: (id: number) => apiClient.delete<void>(`/vehiculos/${id}`),
}
