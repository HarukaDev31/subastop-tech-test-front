import { useCallback } from 'react'
import { planetasLocalesService } from '@/features/planetas-locales/services/planetas-locales.service'
import { navesLocalService } from '@/features/local-naves/services/naves-local.service'
import { vehiculosLocalService } from '@/features/local-vehiculos/services/vehiculos-local.service'
import { especiesLocalService } from '@/features/local-especies/services/especies-local.service'

export interface AutocompleteOption {
  id: number
  label: string
}

export function usePeliculaLocalFormOptions() {
  const fetchPlanetas = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await planetasLocalesService.getAll(1, query || undefined, 25)
    return res.data.map((p) => ({ id: p.id, label: p.name }))
  }, [])

  const fetchNaves = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await navesLocalService.getAll(1, query || undefined, 25)
    return res.data.map((n) => ({ id: n.id, label: n.name }))
  }, [])

  const fetchVehiculos = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await vehiculosLocalService.getAll(1, query || undefined, 25)
    return res.data.map((v) => ({ id: v.id, label: v.name }))
  }, [])

  const fetchEspecies = useCallback(async (query: string): Promise<AutocompleteOption[]> => {
    const res = await especiesLocalService.getAll(1, query || undefined, 25)
    return res.data.map((e) => ({ id: e.id, label: e.name }))
  }, [])

  return { fetchPlanetas, fetchNaves, fetchVehiculos, fetchEspecies }
}
