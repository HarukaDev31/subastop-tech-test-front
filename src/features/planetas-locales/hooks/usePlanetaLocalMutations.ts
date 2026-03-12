'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { planetaLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { planetasLocalesService } from '../services/planetas-locales.service'
import type { CreatePlanetaLocal, UpdatePlanetaLocal } from '../types/planeta-local.types'

export function useCreatePlanetaLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePlanetaLocal) => planetasLocalesService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: planetaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.planetas() })
    },
  })
}

export function useUpdatePlanetaLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdatePlanetaLocal) => planetasLocalesService.update(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: planetaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: planetaLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.planetas() })
    },
  })
}

export function useDeletePlanetaLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => planetasLocalesService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: planetaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.planetas() })
    },
  })
}
