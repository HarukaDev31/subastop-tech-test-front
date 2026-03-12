'use client'

import { useQuery } from '@tanstack/react-query'
import { selectOptionsKeys } from '@/config/query-keys'
import { selectOptionsService } from '@/shared/services/select-options.service'

const STALE_TIME_MS = 10 * 60 * 1000 // 10 minutes — match backend cache

export function useSelectPlanetas() {
  return useQuery({
    queryKey: selectOptionsKeys.planetas(),
    queryFn: () => selectOptionsService.planetas(),
    staleTime: STALE_TIME_MS,
  })
}

export function useSelectEspecies() {
  return useQuery({
    queryKey: selectOptionsKeys.especies(),
    queryFn: () => selectOptionsService.especies(),
    staleTime: STALE_TIME_MS,
  })
}

export function useSelectHabitantes() {
  return useQuery({
    queryKey: selectOptionsKeys.habitantes(),
    queryFn: () => selectOptionsService.habitantes(),
    staleTime: STALE_TIME_MS,
  })
}

export function useSelectPeliculas() {
  return useQuery({
    queryKey: selectOptionsKeys.peliculas(),
    queryFn: () => selectOptionsService.peliculas(),
    staleTime: STALE_TIME_MS,
  })
}

export function useSelectNaves() {
  return useQuery({
    queryKey: selectOptionsKeys.naves(),
    queryFn: () => selectOptionsService.naves(),
    staleTime: STALE_TIME_MS,
  })
}

export function useSelectVehiculos() {
  return useQuery({
    queryKey: selectOptionsKeys.vehiculos(),
    queryFn: () => selectOptionsService.vehiculos(),
    staleTime: STALE_TIME_MS,
  })
}
