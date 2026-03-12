'use client'

import { useQuery } from '@tanstack/react-query'
import { planetaLocalKeys } from '@/config/query-keys'
import { planetasLocalesService } from '../services/planetas-locales.service'

export function usePlanetaLocal(id: number) {
  return useQuery({
    queryKey: planetaLocalKeys.detail(id),
    queryFn: () => planetasLocalesService.getById(id),
    staleTime: 2 * 60 * 1000,
  })
}
