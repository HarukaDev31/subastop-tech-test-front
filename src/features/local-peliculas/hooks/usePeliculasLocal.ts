'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { peliculaLocalKeys, selectOptionsKeys } from '@/config/query-keys'
import { peliculasLocalService } from '../services/peliculas-local.service'
import type { CreatePeliculaLocal, UpdatePeliculaLocal } from '../types/pelicula-local.types'

export function usePeliculasLocal(pagina = 1, titulo?: string) {
  return useQuery({
    queryKey: peliculaLocalKeys.list(pagina, titulo),
    queryFn: ({ signal }) => peliculasLocalService.getAll(pagina, titulo, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}

export function useCreatePeliculaLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CreatePeliculaLocal) => peliculasLocalService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: peliculaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.peliculas() })
    },
  })
}

export function useUpdatePeliculaLocal(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: UpdatePeliculaLocal) => peliculasLocalService.update(id, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: peliculaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: peliculaLocalKeys.detail(id) })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.peliculas() })
    },
  })
}

export function useDeletePeliculaLocal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => peliculasLocalService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: peliculaLocalKeys.lists() })
      qc.invalidateQueries({ queryKey: selectOptionsKeys.peliculas() })
    },
  })
}
