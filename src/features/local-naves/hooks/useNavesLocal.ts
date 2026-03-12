'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { naveLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { navesLocalService } from '../services/naves-local.service'
import type { CreateNaveLocal, UpdateNaveLocal } from '../types/nave-local.types'

export function useNavesLocal(pagina = 1, nombre?: string) {
  return useQuery({
    queryKey: naveLocalKeys.list(pagina, nombre),
    queryFn: ({ signal }) => navesLocalService.getAll(pagina, nombre, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}

export function useCreateNaveLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CreateNaveLocal) => navesLocalService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: naveLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.naves() })
    },
  })
}

export function useUpdateNaveLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: UpdateNaveLocal) => navesLocalService.update(id, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: naveLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: naveLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.naves() })
    },
  })
}

export function useDeleteNaveLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => navesLocalService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: naveLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.naves() })
    },
  })
}
