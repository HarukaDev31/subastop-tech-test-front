'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { habitanteLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { habitantesLocalService } from '../services/habitantes-local.service'
import type { CreateHabitanteLocal, UpdateHabitanteLocal } from '../types/habitante-local.types'

export function useHabitantesLocal(pagina = 1, nombre?: string) {
  return useQuery({
    queryKey: habitanteLocalKeys.list(pagina, nombre),
    queryFn: ({ signal }) => habitantesLocalService.getAll(pagina, nombre, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}

export function useHabitanteLocal(id: number | null | undefined) {
  return useQuery({
    queryKey: habitanteLocalKeys.detail(id ?? 0),
    queryFn: () => habitantesLocalService.getById(id!),
    enabled: !!id && id > 0,
  })
}

export function useCreateHabitanteLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CreateHabitanteLocal) => habitantesLocalService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: habitanteLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.habitantes() })
    },
  })
}

export function useUpdateHabitanteLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: UpdateHabitanteLocal) => habitantesLocalService.update(id, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: habitanteLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: habitanteLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.habitantes() })
    },
  })
}

export function useDeleteHabitanteLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => habitantesLocalService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: habitanteLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.habitantes() })
    },
  })
}
