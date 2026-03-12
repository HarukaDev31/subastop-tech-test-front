'use client'

import { useEffect, useState } from 'react'
import { useHabitantesLocal, useHabitanteLocal, useDeleteHabitanteLocal } from '../hooks/useHabitantesLocal'
import { HabitanteLocalForm } from './HabitanteLocalForm'
import type { HabitanteLocal } from '../types/habitante-local.types'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ListPagination } from '@/shared/components/ui/ListPagination'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export function HabitantesLocalList() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [nombre, setNombre] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingHabitante, setEditingHabitante] = useState<HabitanteLocal | null>(null)

  const { data, isLoading, isFetching, isError, error } = useHabitantesLocal(pagina, nombre || undefined)
  const { data: habitanteDetail } = useHabitanteLocal(editingHabitante?.id)
  const { mutate: eliminar, isPending: isDeleting } = useDeleteHabitanteLocal()
  const initialDataForForm = habitanteDetail?.data ?? editingHabitante ?? undefined

  useEffect(() => {
    const t = setTimeout(() => {
      setNombre(busqueda.trim())
      setPagina(1)
    }, 350)
    return () => clearTimeout(t)
  }, [busqueda])

  function openCreate() {
    setEditingHabitante(null)
    setModalOpen(true)
  }

  function openEdit(h: HabitanteLocal) {
    setEditingHabitante(h)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingHabitante(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 flex-1">
          <Input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por nombre…" className="flex-1" />
          <Button type="submit" variant="secondary" disabled>Buscar</Button>
          {nombre && <Button type="button" variant="ghost" size="icon" onClick={() => { setNombre(''); setBusqueda(''); setPagina(1) }}>✕</Button>}
        </form>
        <Button type="button" onClick={openCreate}>+ Nuevo habitante</Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) setEditingHabitante(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingHabitante ? 'Editar habitante' : 'Nuevo habitante'}</DialogTitle>
          </DialogHeader>
          <HabitanteLocalForm
            key={editingHabitante?.id ?? 'new'}
            initialData={initialDataForForm}
            idForUpdate={editingHabitante?.id}
            onSuccess={closeModal}
            onCancel={closeModal}
          />
        </DialogContent>
      </Dialog>

      {(isLoading || isFetching) ? (
        <ListGridSkeleton />
      ) : isError ? (
        <ErrorState message={(error as Error)?.message} />
      ) : !data?.data?.length ? (
        <EmptyState message={nombre ? `Sin resultados para "${nombre}"` : undefined} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {data.data.map((h: HabitanteLocal) => (
              <Card key={h.id} className="transition-colors hover:border-primary/50">
                <CardHeader className="pb-2">
                  <h3 className="font-bold text-base text-primary">{h.name}</h3>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    {h.planet && (<><dt className="text-muted-foreground">Planeta</dt><dd>{h.planet.name}</dd></>)}
                    {h.species && (<><dt className="text-muted-foreground">Especie</dt><dd>{h.species.name}</dd></>)}
                    {h.gender && (<><dt className="text-muted-foreground">Género</dt><dd>{h.gender}</dd></>)}
                    {h.birth_year && (<><dt className="text-muted-foreground">Año nac.</dt><dd>{h.birth_year}</dd></>)}
                    <dt className="text-muted-foreground">Naves</dt>
                    <dd>{h.starships?.length ?? 0}</dd>
                  </dl>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(h)}>Editar</Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => eliminar(h.id)} disabled={isDeleting}>
                    {isDeleting ? 'Eliminando…' : 'Eliminar'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          {data.meta && data.meta.last_page > 1 && (
            <div className="flex items-center justify-center gap-4">
              <ListPagination
                currentPage={data.meta.current_page}
                totalPages={data.meta.last_page}
                onPageChange={(page) => setPagina(page)}
              />
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default HabitantesLocalList
