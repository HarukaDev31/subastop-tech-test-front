'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { especieLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { especiesLocalService } from '../services/especies-local.service'
import type { CreateEspecieLocal, UpdateEspecieLocal } from '../types/especie-local.types'

export function useEspeciesLocal(pagina = 1, nombre?: string) {
  return useQuery({
    queryKey: especieLocalKeys.list(pagina, nombre),
    queryFn: ({ signal }) => especiesLocalService.getAll(pagina, nombre, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}

export function useCreateEspecieLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CreateEspecieLocal) => especiesLocalService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: especieLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.especies() })
    },
  })
}

export function useUpdateEspecieLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: UpdateEspecieLocal) => especiesLocalService.update(id, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: especieLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: especieLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.especies() })
    },
  })
}

export function useDeleteEspecieLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => especiesLocalService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: especieLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.especies() })
    },
  })
}
