'use client'

import { useEffect, useState } from 'react'
import { useNavesLocal, useDeleteNaveLocal } from '../hooks/useNavesLocal'
import { NaveLocalForm } from './NaveLocalForm'
import type { NaveLocal } from '../types/nave-local.types'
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

export function NavesLocalList() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [nombre, setNombre] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingNave, setEditingNave] = useState<NaveLocal | null>(null)

  const { data, isLoading, isFetching, isError, error } = useNavesLocal(pagina, nombre || undefined)
  const { mutate: eliminar, isPending: isDeleting } = useDeleteNaveLocal()

  useEffect(() => {
    const t = setTimeout(() => {
      setNombre(busqueda.trim())
      setPagina(1)
    }, 350)
    return () => clearTimeout(t)
  }, [busqueda])

  function openCreate() {
    setEditingNave(null)
    setModalOpen(true)
  }

  function openEdit(n: NaveLocal) {
    setEditingNave(n)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingNave(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 flex-1">
          <Input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por nombre…" className="flex-1" />
          <Button type="submit" variant="secondary" disabled>Buscar</Button>
          {nombre && (
            <Button type="button" variant="ghost" size="icon" onClick={() => { setNombre(''); setBusqueda(''); setPagina(1) }}>✕</Button>
          )}
        </form>
        <Button type="button" onClick={openCreate}>+ Nueva nave</Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) setEditingNave(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingNave ? 'Editar nave' : 'Nueva nave'}</DialogTitle>
          </DialogHeader>
          <NaveLocalForm
            key={editingNave?.id ?? 'new'}
            initialData={editingNave ?? undefined}
            idForUpdate={editingNave?.id}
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
            {data.data.map((n: NaveLocal) => (
              <Card key={n.id} className="transition-colors hover:border-primary/50">
                <CardHeader className="pb-2">
                  <h3 className="font-bold text-base text-primary">{n.name}</h3>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                    {n.model && (<><dt className="text-muted-foreground">Modelo</dt><dd>{n.model}</dd></>)}
                    {n.starship_class && (<><dt className="text-muted-foreground">Clase</dt><dd>{n.starship_class}</dd></>)}
                    {n.length != null && (<><dt className="text-muted-foreground">Longitud</dt><dd>{n.length} m</dd></>)}
                    <dt className="text-muted-foreground">Películas</dt>
                    <dd>{n.films?.length ?? 0}</dd>
                    <dt className="text-muted-foreground">Pilotos</dt>
                    <dd>{n.pilots?.length ?? 0}</dd>
                  </dl>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(n)}>Editar</Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => eliminar(n.id)} disabled={isDeleting}>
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

export default NavesLocalList
