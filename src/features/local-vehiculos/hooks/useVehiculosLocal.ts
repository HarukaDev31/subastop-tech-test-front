'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { vehiculoLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { vehiculosLocalService } from '../services/vehiculos-local.service'
import type { CreateVehiculoLocal, UpdateVehiculoLocal } from '../types/vehiculo-local.types'

export function useVehiculosLocal(pagina = 1, nombre?: string) {
  return useQuery({
    queryKey: vehiculoLocalKeys.list(pagina, nombre),
    queryFn: ({ signal }) => vehiculosLocalService.getAll(pagina, nombre, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}

export function useCreateVehiculoLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CreateVehiculoLocal) => vehiculosLocalService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: vehiculoLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.vehiculos() })
    },
  })
}

export function useUpdateVehiculoLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: UpdateVehiculoLocal) => vehiculosLocalService.update(id, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: vehiculoLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: vehiculoLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.vehiculos() })
    },
  })
}

export function useDeleteVehiculoLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => vehiculosLocalService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: vehiculoLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.vehiculos() })
    },
  })
}
