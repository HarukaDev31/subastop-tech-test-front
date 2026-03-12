'use client'

import { useEffect, useState } from 'react'
import { useEspeciesLocal, useDeleteEspecieLocal } from '../hooks/useEspeciesLocal'
import { EspecieLocalForm } from './EspecieLocalForm'
import type { EspecieLocal } from '../types/especie-local.types'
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

export function EspeciesLocalList() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [nombre, setNombre] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEspecie, setEditingEspecie] = useState<EspecieLocal | null>(null)

  const { data, isLoading, isFetching, isError, error } = useEspeciesLocal(pagina, nombre || undefined)
  const { mutate: eliminar, isPending: isDeleting } = useDeleteEspecieLocal()

  useEffect(() => {
    const t = setTimeout(() => {
      setNombre(busqueda.trim())
      setPagina(1)
    }, 350)
    return () => clearTimeout(t)
  }, [busqueda])

  function openCreate() {
    setEditingEspecie(null)
    setModalOpen(true)
  }

  function openEdit(e: EspecieLocal) {
    setEditingEspecie(e)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingEspecie(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 flex-1">
          <Input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por nombre…" className="flex-1" />
          <Button type="submit" variant="secondary" disabled>Buscar</Button>
          {nombre && <Button type="button" variant="ghost" size="icon" onClick={() => { setNombre(''); setBusqueda(''); setPagina(1) }}>✕</Button>}
        </form>
        <Button type="button" onClick={openCreate}>+ Nueva especie</Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) setEditingEspecie(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingEspecie ? 'Editar especie' : 'Nueva especie'}</DialogTitle>
          </DialogHeader>
          <EspecieLocalForm
            key={editingEspecie?.id ?? 'new'}
            initialData={editingEspecie ?? undefined}
            idForUpdate={editingEspecie?.id}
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
            {data.data.map((e: EspecieLocal) => (
              <Card key={e.id} className="transition-colors hover:border-primary/50">
                <CardHeader className="pb-2">
                  <h3 className="font-bold text-base text-primary">{e.name}</h3>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    {e.classification && (<><dt className="text-muted-foreground">Clasificación</dt><dd>{e.classification}</dd></>)}
                    {e.language && (<><dt className="text-muted-foreground">Idioma</dt><dd>{e.language}</dd></>)}
                    {e.homeworld && (<><dt className="text-muted-foreground">Planeta natal</dt><dd>{e.homeworld.name}</dd></>)}
                    <dt className="text-muted-foreground">Habitantes</dt>
                    <dd>{e.people?.length ?? 0}</dd>
                    <dt className="text-muted-foreground">Películas</dt>
                    <dd>{e.films?.length ?? 0}</dd>
                  </dl>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(e)}>Editar</Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => eliminar(e.id)} disabled={isDeleting}>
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

export default EspeciesLocalList
