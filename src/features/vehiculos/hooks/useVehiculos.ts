'use client'

import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { vehiculoKeys } from '@/config/query-keys'
import { vehiculosService } from '../services/vehiculos.service'

const queryOptions = (pagina: number) => ({
  queryKey: vehiculoKeys.list(pagina),
  queryFn: () => vehiculosService.getAll(pagina),
  staleTime: 5 * 60 * 1000,
  placeholderData: (prev: Awaited<ReturnType<typeof vehiculosService.getAll>> | undefined) => prev,
})

export function useVehiculos(pagina = 1) {
  return useQuery(queryOptions(pagina))
}

export function useVehiculosSuspense(pagina = 1) {
  return useSuspenseQuery(queryOptions(pagina))
}
