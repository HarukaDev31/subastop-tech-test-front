'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateHabitanteLocal, useUpdateHabitanteLocal } from '../hooks/useHabitantesLocal'
import type { CreateHabitanteLocal, HabitanteLocal } from '../types/habitante-local.types'
import { useHabitanteLocalFormOptions } from '../hooks/useHabitanteLocalFormOptions'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const schema = z.object({
  name: z.string().min(1, 'Name required').max(100, 'Máx. 100 caracteres'),
  planet_id: z.number().int().min(1, 'Planet ID required'),
  species_id: z.union([z.number().int().min(0), z.null()]).optional(),
  height: z.union([z.number().int().min(0).max(500), z.null()]).optional(),
  mass: z.union([z.number().int().min(0).max(1000), z.null()]).optional(),
  hair_color: z.string().max(50).optional(),
  skin_color: z.string().max(50).optional(),
  eye_color: z.string().max(50).optional(),
  birth_year: z.union([
    z.string().max(20).regex(/^[\w\s.\-]+$/, 'Solo letras, números, espacios, puntos y guiones'),
    z.literal(''),
  ]).optional(),
  gender: z.union([
    z.enum(['masculino', 'femenino', 'hermafrodita', 'sin género', 'desconocido']),
    z.literal(''),
    z.literal('__none__'),
  ]).optional(),
})

const GENDER_VALUES = ['masculino', 'femenino', 'hermafrodita', 'sin género', 'desconocido'] as const
function isValidGender(s: string | null | undefined): s is (typeof GENDER_VALUES)[number] {
  return !!s && GENDER_VALUES.includes(s as (typeof GENDER_VALUES)[number])
}

type FormValues = z.infer<typeof schema>

function formValuesToCreate(values: FormValues): CreateHabitanteLocal {
  return {
    name: values.name,
    planet_id: values.planet_id,
    ...(values.species_id != null && values.species_id > 0 && { species_id: values.species_id }),
    ...(values.height != null && { height: values.height }),
    ...(values.mass != null && { mass: values.mass }),
    ...(values.hair_color && { hair_color: values.hair_color }),
    ...(values.skin_color && { skin_color: values.skin_color }),
    ...(values.eye_color && { eye_color: values.eye_color }),
    ...(values.birth_year && { birth_year: values.birth_year }),
    gender: (values.gender && values.gender !== '__none__') ? values.gender : null,
  }
}

const defaultValues: FormValues = {
  name: '',
  planet_id: 1,
  species_id: undefined,
  height: undefined,
  mass: undefined,
  hair_color: '',
  skin_color: '',
  eye_color: '',
  birth_year: '',
  gender: '',
}

export interface HabitanteLocalFormProps {
  initialData?: HabitanteLocal | null
  idForUpdate?: number
  onSuccess?: () => void
  onCancel?: () => void
}

export function HabitanteLocalForm({ initialData, idForUpdate, onSuccess, onCancel }: HabitanteLocalFormProps) {
  const isEdit = initialData != null
  const updateId = idForUpdate ?? initialData?.id ?? 0
  const { mutate: crear, isPending: isPendingCreate, error: errorCreate } = useCreateHabitanteLocal()
  const { mutate: actualizar, isPending: isPendingUpdate, error: errorUpdate } = useUpdateHabitanteLocal(updateId)
  const { fetchPlanetas, fetchEspecies } = useHabitanteLocalFormOptions()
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
        planet_id: initialData.planet_id,
        species_id: initialData.species_id ?? undefined,
        height: initialData.height ?? undefined,
        mass: initialData.mass ?? undefined,
        hair_color: initialData.hair_color ?? '',
        skin_color: initialData.skin_color ?? '',
        eye_color: initialData.eye_color ?? '',
        birth_year: initialData.birth_year ?? '',
        gender: isValidGender(initialData.gender) ? initialData.gender : '',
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
                    <Input placeholder="e.g. Luke Skywalker" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="planet_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Planeta *</FormLabel>
                  <FormControl>
                    <Autocomplete
                      value={field.value ?? null}
                      onChange={(id) => field.onChange(id ?? 1)}
                      fetchOptions={fetchPlanetas}
                      placeholder="Buscar planeta..."
                      displayLabel={initialData?.planet?.name}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="species_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Especie</FormLabel>
                  <FormControl>
                    <Autocomplete
                      value={field.value ?? null}
                      onChange={(id) => field.onChange(id === null ? undefined : id)}
                      fetchOptions={fetchEspecies}
                      placeholder="Buscar especie..."
                      displayLabel={initialData?.species?.name}
                      allowClear
                      clearLabel="Ninguna"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Height (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        max={500}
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
                name="mass"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mass (kg)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        max={1000}
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) => field.onChange(e.target.value === '' ? null : Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="hair_color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hair color</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skin_color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skin color</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="eye_color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Eye color</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="birth_year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Birth year</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 19BBY" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Género</FormLabel>
                  <Select
                    value={isValidGender(field.value) ? field.value : '__none__'}
                    onValueChange={(v) => field.onChange(v === '__none__' ? '' : v)}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Seleccionar género" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="__none__">Ninguno</SelectItem>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="femenino">Femenino</SelectItem>
                      <SelectItem value="hermafrodita">Hermafrodita</SelectItem>
                      <SelectItem value="sin género">Sin género</SelectItem>
                      <SelectItem value="desconocido">Desconocido</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isPending ? (isEdit ? 'Guardando…' : 'Creando…') : isEdit ? 'Guardar' : 'Crear habitante'}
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
