'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateEspecieLocal, useUpdateEspecieLocal } from '../hooks/useEspeciesLocal'
import type { CreateEspecieLocal, EspecieLocal } from '../types/especie-local.types'
import { useEspecieLocalFormOptions } from '../hooks/useEspecieLocalFormOptions'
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
  classification: z.string().max(100).optional(),
  language: z.string().max(100).optional(),
  homeworld_id: z.union([z.number().int().min(1), z.null()]).optional(),
  film_ids: z.array(z.number()).optional(),
})

type FormValues = z.infer<typeof schema>

function formValuesToCreate(values: FormValues): CreateEspecieLocal {
  return {
    name: values.name,
    ...(values.classification && { classification: values.classification }),
    ...(values.language && { language: values.language }),
    ...(values.homeworld_id != null && values.homeworld_id > 0 && { homeworld_id: values.homeworld_id }),
    film_ids: values.film_ids?.length ? values.film_ids : undefined,
  }
}

const defaultValues: FormValues = {
  name: '',
  classification: '',
  language: '',
  homeworld_id: undefined,
  film_ids: [],
}

export interface EspecieLocalFormProps {
  initialData?: EspecieLocal | null
  idForUpdate?: number
  onSuccess?: () => void
  onCancel?: () => void
}

export function EspecieLocalForm({ initialData, idForUpdate, onSuccess, onCancel }: EspecieLocalFormProps) {
  const isEdit = initialData != null
  const updateId = idForUpdate ?? initialData?.id ?? 0
  const filmLabelsRef = useRef<Record<number, string>>({})
  const initialFilmLabels = useMemo(() => {
    const labels: Record<number, string> = {}
    initialData?.films?.forEach((f) => { labels[f.id] = f.title })
    return labels
  }, [initialData])
  const { mutate: crear, isPending: isPendingCreate, error: errorCreate } = useCreateEspecieLocal()
  const { mutate: actualizar, isPending: isPendingUpdate, error: errorUpdate } = useUpdateEspecieLocal(updateId)
  const { fetchPlanetas, fetchPeliculas } = useEspecieLocalFormOptions()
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
        classification: initialData.classification ?? '',
        language: initialData.language ?? '',
        homeworld_id: initialData.homeworld?.id ?? undefined,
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
                    <Input placeholder="e.g. Human" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="classification"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Classification</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. mammal" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="language"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Language</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Galactic Basic" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="homeworld_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Planeta natal</FormLabel>
                  <FormControl>
                    <Autocomplete
                      value={field.value ?? null}
                      onChange={(id) => field.onChange(id === null ? undefined : id)}
                      fetchOptions={fetchPlanetas}
                      placeholder="Buscar planeta..."
                      displayLabel={initialData?.homeworld?.name}
                      allowClear
                      clearLabel="Ninguno"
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
                const selectedIds = field.value ?? []
                return (
                  <FormItem>
                    <FormLabel>Películas</FormLabel>
                    <div className="space-y-2">
                      <Autocomplete
                        onAdd={(opt) => {
                          field.onChange([...selectedIds, opt.id])
                          filmLabelsRef.current[opt.id] = opt.label
                        }}
                        fetchOptions={fetchPeliculas}
                        placeholder="Añadir película…"
                        excludeIds={selectedIds}
                      />
                      {selectedIds.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {selectedIds.map((id) => (
                              <li
                                key={id}
                                className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-sm"
                              >
                                {filmLabelsRef.current[id] ?? initialFilmLabels[id] ?? `#${id}`}
                                <button
                                  type="button"
                                  className="ml-1 rounded p-0.5 hover:bg-destructive/20"
                                  onClick={() => field.onChange(selectedIds.filter((i) => i !== id))}
                                >
                                  ×
                                </button>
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
            {isPending ? (isEdit ? 'Guardando…' : 'Creando…') : isEdit ? 'Guardar' : 'Crear especie'}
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
