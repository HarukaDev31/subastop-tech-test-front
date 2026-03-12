import { useCallback } from 'react'
import { planetasLocalesService } from '@/features/planetas-locales/services/planetas-locales.service'
import { peliculasLocalService } from '@/features/local-peliculas/services/peliculas-local.service'

export interface AutocompleteOption {
  id: number
  label: string
}

export function useEspecieLocalFormOptions() {
  const fetchPlanetas = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await planetasLocalesService.getAll(1, query || undefined, 25)
    return res.data.map((p) => ({ id: p.id, label: p.name }))
  }, [])

  const fetchPeliculas = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await peliculasLocalService.getAll(1, query || undefined, 25)
    return res.data.map((p) => ({ id: p.id, label: p.title }))
  }, [])

  return { fetchPlanetas, fetchPeliculas }
}
