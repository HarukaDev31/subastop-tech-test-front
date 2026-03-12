'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { especieKeys } from '@/config/query-keys'
import { especiesService } from '../services/especies.service'

const queryOptions = (pagina: number) => ({
  queryKey: especieKeys.list(pagina),
  queryFn: () => especiesService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof especiesService.getAll>> | undefined) => prev,
})

export function useEspecies(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function useEspeciesSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
