'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { peliculaKeys } from '@/config/query-keys'
import { peliculasService } from '../services/peliculas.service'

const queryOptions = (pagina: number) => ({
  queryKey: peliculaKeys.list(pagina),
  queryFn: () => peliculasService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof peliculasService.getAll>> | undefined) => prev,
})

export function usePeliculas(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function usePeliculasSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
