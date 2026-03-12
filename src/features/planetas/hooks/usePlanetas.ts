'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { planetaKeys } from '@/config/query-keys'
import { planetasService } from '../services/planetas.service'

const queryOptions = (pagina: number) => ({
  queryKey: planetaKeys.list(pagina),
  queryFn: () => planetasService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof planetasService.getAll>> | undefined) => prev,
})

export function usePlanetas(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function usePlanetasSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
