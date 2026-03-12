'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { naveKeys } from '@/config/query-keys'
import { navesService } from '../services/naves.service'

const queryOptions = (pagina: number) => ({
  queryKey: naveKeys.list(pagina),
  queryFn: () => navesService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof navesService.getAll>> | undefined) => prev,
})

export function useNaves(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function useNavesSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
