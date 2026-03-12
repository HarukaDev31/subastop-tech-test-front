'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateVehiculoLocal, useUpdateVehiculoLocal } from '../hooks/useVehiculosLocal'
import type { CreateVehiculoLocal, VehiculoLocal } from '../types/vehiculo-local.types'
import { useVehiculoLocalFormOptions } from '../hooks/useVehiculoLocalFormOptions'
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
  name: z.string().min(1, 'Name required').max(100, 'Máx. 100 caracteres'),
  model: z.string().max(150).optional(),
  manufacturer: z.string().max(200).optional(),
  vehicle_class: z.string().max(100).optional(),
  length: z.union([z.number().min(0), z.null()]).optional(),
  film_ids: z.array(z.number()).optional(),
})

type FormValues = z.infer<typeof schema>

function formValuesToCreate(values: FormValues): CreateVehiculoLocal {
  return {
    name: values.name,
    ...(values.model && { model: values.model }),
    ...(values.manufacturer && { manufacturer: values.manufacturer }),
    ...(values.vehicle_class && { vehicle_class: values.vehicle_class }),
    ...(values.length != null && { length: values.length }),
    film_ids: values.film_ids?.length ? values.film_ids : undefined,
  }
}

const defaultValues: FormValues = {
  name: '',
  model: '',
  manufacturer: '',
  vehicle_class: '',
  length: undefined,
  film_ids: [],
}

export interface VehiculoLocalFormProps {
  initialData?: VehiculoLocal | null
  idForUpdate?: number
  onSuccess?: () => void
  onCancel?: () => void
}

export function VehiculoLocalForm({ initialData, idForUpdate, onSuccess, onCancel }: VehiculoLocalFormProps) {
  const isEdit = initialData != null
  const updateId = idForUpdate ?? initialData?.id ?? 0
  const filmLabelsRef = useRef<Record<number, string>>({})
  const initialFilmLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.films?.forEach((f) => { labels[f.id] = f.title })
    return labels
  }, [initialData])
  const { mutate: crear, isPending: isPendingCreate, error: errorCreate } = useCreateVehiculoLocal()
  const { mutate: actualizar, isPending: isPendingUpdate, error: errorUpdate } = useUpdateVehiculoLocal(updateId)
  const { fetchPeliculas } = useVehiculoLocalFormOptions()
  const isPending = isPendingCreate || isPendingUpdate
  const error = errorCreate ?? errorUpdate

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        name: initialData.name,
        model: initialData.model ?? '',
        manufacturer: initialData.manufacturer ?? '',
        vehicle_class: initialData.vehicle_class ?? '',
        length: initialData.length ?? undefined,
        film_ids: initialData.films?.map((f) => f.id) ?? [],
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Sand Crawler" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="manufacturer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Manufacturer</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="vehicle_class"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle class</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. wheeled" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="length"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Length</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={0}
                      {...field}
                      value={field.value ?? ''}
                      onChange={(e) => field.onChange(e.target.value === '' ? null : Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="film_ids"
              render={({ field }) => {
                const selected = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Películas</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selected, opt.id])
                          filmLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchPeliculas}
                        placeholder="Añadir película…"
                        excludeIds={selected}
                      />
                      {selected.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selected.map((id) => (
                            <li key={id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm">
                              {filmLabelsRef.current[id] ?? initialFilmLabels[id] ?? `#${id}`}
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
            {isPending ? (isEdit ? 'Guardando…' : 'Creando…') : isEdit ? 'Guardar' : 'Crear vehículo'}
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
