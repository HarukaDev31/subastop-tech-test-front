import { useCallback } from 'react'
import { planetasLocalesService } from '@/features/planetas-locales/services/planetas-locales.service'
import { especiesLocalService } from '@/features/local-especies/services/especies-local.service'

export interface AutocompleteOption {
  id: number
  label: string
}

export function useHabitanteLocalFormOptions() {
  const fetchPlanetas = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await planetasLocalesService.getAll(1, query || undefined, 25)
    return res.data.map((p) => ({ id: p.id, label: p.name }))
  }, [])

  const fetchEspecies = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await especiesLocalService.getAll(1, query || undefined, 25)
    return res.data.map((e) => ({ id: e.id, label: e.name }))
  }, [])

  return { fetchPlanetas, fetchEspecies }
}
