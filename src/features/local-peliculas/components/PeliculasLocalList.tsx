'use client'

import { useEffect, useState } from 'react'
import { usePeliculasLocal, useDeletePeliculaLocal } from '../hooks/usePeliculasLocal'
import { PeliculaLocalForm } from './PeliculaLocalForm'
import type { PeliculaLocal } from '../types/pelicula-local.types'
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

export function PeliculasLocalList() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [titulo, setTitulo] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPelicula, setEditingPelicula] = useState<PeliculaLocal | null>(null)

  const { data, isLoading, isFetching, isError, error } = usePeliculasLocal(pagina, titulo || undefined)
  const { mutate: eliminar, isPending: isDeleting } = useDeletePeliculaLocal()

  useEffect(() => {
    const t = setTimeout(() => {
      setTitulo(busqueda.trim())
      setPagina(1)
    }, 350)
    return () => clearTimeout(t)
  }, [busqueda])

  function openCreate() {
    setEditingPelicula(null)
    setModalOpen(true)
  }

  function openEdit(p: PeliculaLocal) {
    setEditingPelicula(p)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingPelicula(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 flex-1">
          <Input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por título…"
            className="flex-1"
          />
          <Button type="submit" variant="secondary" disabled>Buscar</Button>
          {titulo && (
            <Button type="button" variant="ghost" size="icon" onClick={() => { setTitulo(''); setBusqueda(''); setPagina(1) }}>
              ✕
            </Button>
          )}
        </form>
        <Button type="button" onClick={openCreate}>+ Nueva película</Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) setEditingPelicula(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingPelicula ? 'Editar película' : 'Nueva película'}</DialogTitle>
          </DialogHeader>
          <PeliculaLocalForm
            key={editingPelicula?.id ?? 'new'}
            initialData={editingPelicula ?? undefined}
            idForUpdate={editingPelicula?.id}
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
        <EmptyState message={titulo ? `Sin resultados para "${titulo}"` : undefined} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {data.data.map((p: PeliculaLocal) => (
              <Card key={p.id} className="transition-colors hover:border-primary/50">
                <CardHeader className="pb-2 flex flex-row items-start justify-between gap-2">
                  <h3 className="font-bold text-base leading-tight text-primary">{p.title}</h3>
                  <span className="shrink-0 rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">Ep. {p.episode_id}</span>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    <dt className="text-muted-foreground">Director</dt>
                    <dd>{p.director}</dd>
                    {p.producer && (
                      <>
                        <dt className="text-muted-foreground">Productor</dt>
                        <dd>{p.producer}</dd>
                      </>
                    )}
                    {p.release_date && (
                      <>
                        <dt className="text-muted-foreground">Estreno</dt>
                        <dd>{p.release_date}</dd>
                      </>
                    )}
                    <dt className="text-muted-foreground">Planetas</dt>
                    <dd>{p.planets?.length ?? 0}</dd>
                    <dt className="text-muted-foreground">Naves</dt>
                    <dd>{p.starships?.length ?? 0}</dd>
                  </dl>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(p)}>Editar</Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => eliminar(p.id)} disabled={isDeleting}>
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

export default PeliculasLocalList
