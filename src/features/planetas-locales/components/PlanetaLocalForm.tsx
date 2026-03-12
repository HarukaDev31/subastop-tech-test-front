'use client'

import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreatePlanetaLocal, useUpdatePlanetaLocal } from '../hooks/usePlanetaLocalMutations'
import type { CreatePlanetaLocal, PlanetaLocal } from '../types/planeta-local.types'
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
import { Loader2, Plus, X } from 'lucide-react'

const inhabitantSchema = z.object({
  name: z.string().min(1, 'Nombre requerido').max(100, 'Máx. 100 caracteres'),
})

const schema = z.object({
  name: z.string().min(1, 'Nombre del planeta requerido').max(100, 'Máx. 100 caracteres'),
  climate: z.string().max(100).optional(),
  terrain: z.string().max(100).optional(),
  diameter: z.union([z.number().min(0), z.null()]).optional(),
  population: z.union([z.number().min(0), z.null()]).optional(),
  rotation_period: z.union([z.number().min(0), z.null()]).optional(),
  orbital_period: z.union([z.number().min(0), z.null()]).optional(),
  gravity: z.string().max(50).optional(),
  surface_water: z.union([z.number().min(0).max(100), z.null()]).optional(),
  inhabitants: z.array(inhabitantSchema).optional(),
})

type FormValues = z.infer<typeof schema>

const defaultValues: FormValues = {
  name: '',
  climate: '',
  terrain: '',
  diameter: undefined,
  population: undefined,
  rotation_period: undefined,
  orbital_period: undefined,
  gravity: '',
  surface_water: undefined,
  inhabitants: [],
}

function formValuesToCreatePlanetaLocal(values: FormValues): CreatePlanetaLocal {
  return {
    name: values.name,
    ...(values.climate && { climate: values.climate }),
    ...(values.terrain && { terrain: values.terrain }),
    ...(values.diameter != null && { diameter: values.diameter }),
    ...(values.population != null && { population: values.population }),
    ...(values.rotation_period != null && { rotation_period: values.rotation_period }),
    ...(values.orbital_period != null && { orbital_period: values.orbital_period }),
    ...(values.gravity && { gravity: values.gravity }),
    ...(values.surface_water != null && { surface_water: values.surface_water }),
    ...(values.inhabitants?.length ? { inhabitants: values.inhabitants } : undefined),
  }
}

export interface PlanetaLocalFormProps {
  /** Si se pasa, modo edición; si no, modo creación */
  initialData?: PlanetaLocal | null
  /** ID del registro al editar (debe coincidir con initialData.id para que el backend ignore el unique) */
  idForUpdate?: number
  /** Llamado tras crear/actualizar correctamente (ej. cerrar modal) */
  onSuccess?: () => void
  /** Si true, no mostrar botón Cancel (ej. dentro de modal con su propio cierre) */
  hideCancel?: boolean
  onCancel?: () => void
}

export function PlanetaLocalForm({
  initialData,
  idForUpdate,
  onSuccess,
  hideCancel,
  onCancel,
}: PlanetaLocalFormProps) {
  const isEdit = initialData != null
  const updateId = idForUpdate ?? initialData?.id ?? 0
  const { mutate: crear, isPending: isPendingCreate, error: errorCreate } = useCreatePlanetaLocal()
  const { mutate: actualizar, isPending: isPendingUpdate, error: errorUpdate } = useUpdatePlanetaLocal(updateId)
  const isPending = isPendingCreate || isPendingUpdate
  const error = errorCreate ?? errorUpdate

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  useEffect(() => {
    if (initialData) {
      const toNum = (v: number | string | null | undefined): number | undefined =>
        v === null || v === undefined || v === '' ? undefined : Number(v)
      form.reset({
        name: initialData.name,
        climate: initialData.climate ?? '',
        terrain: initialData.terrain ?? '',
        diameter: toNum(initialData.diameter),
        population: toNum(initialData.population),
        rotation_period: toNum(initialData.rotation_period),
        orbital_period: toNum(initialData.orbital_period),
        gravity: initialData.gravity ?? '',
        surface_water: toNum(initialData.surface_water),
        inhabitants: [],
      })
    } else {
      form.reset(defaultValues)
    }
  }, [initialData, form])

  const inhabitants = useWatch({ control: form.control, name: 'inhabitants' }) ?? []

  function addHabitante() {
    form.setValue('inhabitants', [...inhabitants, { name: '' }])
  }

  function removeHabitante(idx: number) {
    form.setValue(
      'inhabitants',
      inhabitants.filter((_, i) => i !== idx)
    )
  }

  function onSubmit(values: FormValues) {
    if (isEdit && initialData && updateId > 0) {
      actualizar(
        {
          name: values.name,
          climate: values.climate || undefined,
          terrain: values.terrain || undefined,
          diameter: values.diameter ?? undefined,
          population: values.population ?? undefined,
          rotation_period: values.rotation_period ?? undefined,
          orbital_period: values.orbital_period ?? undefined,
          gravity: values.gravity || undefined,
          surface_water: values.surface_water ?? undefined,
        },
        { onSuccess }
      )
    } else {
      crear(formValuesToCreatePlanetaLocal(values), { onSuccess })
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
                    <Input placeholder="e.g. Tatooine" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="climate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Climate</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. arid" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="terrain"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Terrain</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. desert" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="diameter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Diameter</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="km"
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(e.target.value === '' ? null : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="population"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Population</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="e.g. 200000"
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(e.target.value === '' ? null : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="rotation_period"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rotation period</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="hours"
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(e.target.value === '' ? null : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="orbital_period"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Orbital period</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="days"
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(e.target.value === '' ? null : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="gravity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gravity</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 1 standard" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="surface_water"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Surface water (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(e.target.value === '' ? null : Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

        {!isEdit && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <FormLabel>Inhabitants</FormLabel>
              <Button type="button" variant="outline" size="sm" onClick={addHabitante}>
                <Plus className="size-4 mr-1" />
                Add
              </Button>
            </div>
            {inhabitants.length > 0 && (
              <ul className="space-y-2">
                {inhabitants.map((_, idx) => (
                  <li key={idx} className="flex gap-2 items-center">
                    <FormField
                      control={form.control}
                      name={`inhabitants.${idx}.name`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input placeholder="Inhabitant name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeHabitante(idx)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <X className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isPending ? (isEdit ? 'Guardando…' : 'Creando…') : isEdit ? 'Guardar' : 'Crear planeta'}
          </Button>
          {!hideCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </Form>
  )
}
