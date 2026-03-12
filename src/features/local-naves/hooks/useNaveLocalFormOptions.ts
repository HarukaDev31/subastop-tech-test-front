import { useCallback } from 'react'
import { habitantesLocalService } from '@/features/local-habitantes/services/habitantes-local.service'
import { peliculasLocalService } from '@/features/local-peliculas/services/peliculas-local.service'

export interface AutocompleteOption {
  id: number
  label: string
}

export function useNaveLocalFormOptions() {
  const fetchHabitantes = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await habitantesLocalService.getAll(1, query || undefined, 25)
    return res.data.map((h) => ({ id: h.id, label: h.name }))
  }, [])

  const fetchPeliculas = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await peliculasLocalService.getAll(1, query || undefined, 25)
    return res.data.map((p) => ({ id: p.id, label: p.title }))
  }, [])

  return { fetchHabitantes, fetchPeliculas }
}
