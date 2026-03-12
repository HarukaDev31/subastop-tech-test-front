'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreatePeliculaLocal, useUpdatePeliculaLocal } from '../hooks/usePeliculasLocal'
import type { CreatePeliculaLocal, PeliculaLocal } from '../types/pelicula-local.types'
import { usePeliculaLocalFormOptions } from '../hooks/usePeliculaLocalFormOptions'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Autocomplete } from '@/components/ui/autocomplete'
import { Loader2 } from 'lucide-react'

const schema = z.object({
  title: z.string().min(1, 'Title required').max(150, 'Máx. 150 caracteres'),
  episode_id: z.number().int().min(1, 'Episode ID required').max(255, 'Máx. 255'),
  director: z.string().min(1, 'Director required').max(100, 'Máx. 100 caracteres'),
  producer: z.string().max(200).optional(),
  release_date: z.string().optional(),
  planet_ids: z.array(z.number()).optional(),
  starship_ids: z.array(z.number()).optional(),
  vehicle_ids: z.array(z.number()).optional(),
  species_ids: z.array(z.number()).optional(),
})

type FormValues = z.infer<typeof schema>

function formValuesToCreate(values: FormValues): CreatePeliculaLocal {
  return {
    title: values.title,
    episode_id: values.episode_id,
    director: values.director,
    ...(values.producer && { producer: values.producer }),
    ...(values.release_date && { release_date: values.release_date }),
    planet_ids: values.planet_ids?.length ? values.planet_ids : undefined,
    starship_ids: values.starship_ids?.length ? values.starship_ids : undefined,
    vehicle_ids: values.vehicle_ids?.length ? values.vehicle_ids : undefined,
    species_ids: values.species_ids?.length ? values.species_ids : undefined,
  }
}

const defaultValues: FormValues = {
  title: '',
  episode_id: 1,
  director: '',
  producer: '',
  release_date: '',
  planet_ids: [],
  starship_ids: [],
  vehicle_ids: [],
  species_ids: [],
}

export interface PeliculaLocalFormProps {
  initialData?: PeliculaLocal | null
  idForUpdate?: number
  onSuccess?: () => void
  onCancel?: () => void
}

export function PeliculaLocalForm({ initialData, idForUpdate, onSuccess, onCancel }: PeliculaLocalFormProps) {
  const isEdit = initialData != null
  const updateId = idForUpdate ?? initialData?.id ?? 0
  const planetLabelsRef = useRef<Record<number, string>>({})
  const starshipLabelsRef = useRef<Record<number, string>>({})
  const vehicleLabelsRef = useRef<Record<number, string>>({})
  const speciesLabelsRef = useRef<Record<number, string>>({})
  const initialPlanetLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.planets?.forEach((p) => { labels[p.id] = p.name })
    return labels
  }, [initialData])
  const initialStarshipLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.starships?.forEach((s) => { labels[s.id] = s.name })
    return labels
  }, [initialData])
  const initialVehicleLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.vehicles?.forEach((v) => { labels[v.id] = v.name })
    return labels
  }, [initialData])
  const initialSpeciesLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.species?.forEach((s) => { labels[s.id] = s.name })
    return labels
  }, [initialData])
  const { mutate: crear, isPending: isPendingCreate, error: errorCreate } = useCreatePeliculaLocal()
  const { mutate: actualizar, isPending: isPendingUpdate, error: errorUpdate } = useUpdatePeliculaLocal(updateId)
  const { fetchPlanetas, fetchNaves, fetchVehiculos, fetchEspecies } = usePeliculaLocalFormOptions()
  const isPending = isPendingCreate || isPendingUpdate
  const error = errorCreate ?? errorUpdate

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        episode_id: initialData.episode_id,
        director: initialData.director,
        producer: initialData.producer ?? '',
        release_date: initialData.release_date ?? '',
        planet_ids: initialData.planets?.map((p) => p.id) ?? [],
        starship_ids: initialData.starships?.map((s) => s.id) ?? [],
        vehicle_ids: initialData.vehicles?.map((v) => v.id) ?? [],
        species_ids: initialData.species?.map((s) => s.id) ?? [],
      })
    } else {
      form.reset(defaultValues)
    }
  }, [initialData, form])

  function onSubmit(values: FormValues) {
    const payload = formValuesToCreate(values)
    if (isEdit && initialData && updateId > 0) {
      actualizar(payload, { onSuccess })
    } else {
      crear(payload, { onSuccess })
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md p-3">
            {(error as Error).message}
          </p>
        )}

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. A New Hope" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="episode_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Episode ID *</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value === '' ? 1 : Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="director"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Director *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. George Lucas" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="producer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Producer</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="release_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Release date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="planet_ids"
              render={({ field }) => {
                const selected = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Planetas</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selected, opt.id])
                          planetLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchPlanetas}
                        placeholder="Añadir planeta…"
                        excludeIds={selected}
                      />
                      {selected.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selected.map((id) => (
                            <li key={id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm">
                              {planetLabelsRef.current[id] ?? initialPlanetLabels[id] ?? `#${id}`}
                              <button type="button" className="ml-1 rounded p-0.5 hover:bg-destructive/20" onClick={() => field.onChange(selected.filter((i) => i !== id))}>×</button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />

            <FormField
              control={form.control}
              name="starship_ids"
              render={({ field }) => {
                const selected = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Naves</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selected, opt.id])
                          starshipLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchNaves}
                        placeholder="Añadir nave…"
                        excludeIds={selected}
                      />
                      {selected.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selected.map((id) => (
                            <li key={id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm">
                              {starshipLabelsRef.current[id] ?? initialStarshipLabels[id] ?? `#${id}`}
                              <button type="button" className="ml-1 rounded p-0.5 hover:bg-destructive/20" onClick={() => field.onChange(selected.filter((i) => i !== id))}>×</button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />

            <FormField
              control={form.control}
              name="vehicle_ids"
              render={({ field }) => {
                const selected = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Vehículos</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selected, opt.id])
                          vehicleLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchVehiculos}
                        placeholder="Añadir vehículo…"
                        excludeIds={selected}
                      />
                      {selected.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selected.map((id) => (
                            <li key={id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm">
                              {vehicleLabelsRef.current[id] ?? initialVehicleLabels[id] ?? `#${id}`}
                              <button type="button" className="ml-1 rounded p-0.5 hover:bg-destructive/20" onClick={() => field.onChange(selected.filter((i) => i !== id))}>×</button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />

            <FormField
              control={form.control}
              name="species_ids"
              render={({ field }) => {
                const selected = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Especies</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selected, opt.id])
                          speciesLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchEspecies}
                        placeholder="Añadir especie…"
                        excludeIds={selected}
                      />
                      {selected.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selected.map((id) => (
                            <li key={id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm">
                              {speciesLabelsRef.current[id] ?? initialSpeciesLabels[id] ?? `#${id}`}
                              <button type="button" className="ml-1 rounded p-0.5 hover:bg-destructive/20" onClick={() => field.onChange(selected.filter((i) => i !== id))}>×</button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isPending ? (isEdit ? 'Guardando…' : 'Creando…') : isEdit ? 'Guardar' : 'Crear película'}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </Form>
  )
}
