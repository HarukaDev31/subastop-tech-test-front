'use client'

import { useQuery } from '@tanstack/react-query'
import { planetaLocalKeys } from '@/config/query-keys'
import { planetasLocalesService } from '../services/planetas-locales.service'

export function usePlanetasLocales(pagina = 1, nombre?: string) {
  return useQuery({
    queryKey: planetaLocalKeys.list(pagina, nombre),
    queryFn: ({ signal }) => planetasLocalesService.getAll(pagina, nombre, 25, signal),
    staleTime: 2 * 60 * 1000,
    placeholderData: (prev) => prev,
  })
}
