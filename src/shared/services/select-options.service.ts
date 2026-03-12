import { apiClient } from '@/shared/lib/api-client'
import type { ApiResponse } from '@/shared/types/api.types'

export interface SelectOptionName {
  id: number
  name: string
}

export interface SelectOptionTitle {
  id: number
  title: string
}

export const selectOptionsService = {
  planetas: () =>
    apiClient.get<ApiResponse<SelectOptionName[]>>('/select/planetas'),
  especies: () =>
    apiClient.get<ApiResponse<SelectOptionName[]>>('/select/especies'),
  habitantes: () =>
    apiClient.get<ApiResponse<SelectOptionName[]>>('/select/habitantes'),
  peliculas: () =>
    apiClient.get<ApiResponse<SelectOptionTitle[]>>('/select/peliculas'),
  naves: () =>
    apiClient.get<ApiResponse<SelectOptionName[]>>('/select/naves'),
  vehiculos: () =>
    apiClient.get<ApiResponse<SelectOptionName[]>>('/select/vehiculos'),
}
