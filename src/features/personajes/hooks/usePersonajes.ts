'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { personajeKeys } from '@/config/query-keys'
import { personajesService } from '../services/personajes.service'

const queryOptions = (pagina: number) => ({
  queryKey: personajeKeys.list(pagina),
  queryFn: () => personajesService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof personajesService.getAll>> | undefined) => prev,
})

export function usePersonajes(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function usePersonajesSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
