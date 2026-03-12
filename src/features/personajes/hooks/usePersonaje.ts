'use client'

import { useQuery } from '@tanstack/react-query'
import { personajeKeys } from '@/config/query-keys'
import { personajesService } from '../services/personajes.service'

export function usePersonaje(id: number) {
  return useQuery({
    queryKey: personajeKeys.detail(id),
    queryFn: () => personajesService.getById(id),
    staleTime: 10 * 60 * 1000,
  })
}
