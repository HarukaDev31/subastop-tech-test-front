'use client'

import { useEffect, useState } from 'react'
import { usePlanetasLocales } from '../hooks/usePlanetasLocales'
import { PlanetaLocalCard } from './PlanetaLocalCard'
import { PlanetaLocalForm } from './PlanetaLocalForm'
import type { PlanetaLocal } from '../types/planeta-local.types'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ListPagination } from '@/shared/components/ui/ListPagination'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export function PlanetasLocalesList() {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [nombre, setNombre] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPlaneta, setEditingPlaneta] = useState<PlanetaLocal | null>(null)

  const { data, isLoading, isFetching, isError, error } = usePlanetasLocales(pagina, nombre || undefined)

  useEffect(() => {
    const t = setTimeout(() => {
      setNombre(busqueda.trim())
      setPagina(1)
    }, 350)
    return () => clearTimeout(t)
  }, [busqueda])

  function openCreate() {
    setEditingPlaneta(null)
    setModalOpen(true)
  }

  function openEdit(planeta: PlanetaLocal) {
    setEditingPlaneta(planeta)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingPlaneta(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 flex-1">
          <Input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre…"
            className="flex-1"
          />
          <Button type="submit" variant="secondary" disabled>Buscar</Button>
          {nombre && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => { setNombre(''); setBusqueda(''); setPagina(1) }}
            >
              ✕
            </Button>
          )}
        </form>
        <Button type="button" onClick={openCreate}>
          + Nuevo planeta
        </Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) setEditingPlaneta(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingPlaneta ? 'Editar planeta' : 'Nuevo planeta'}</DialogTitle>
          </DialogHeader>
          <PlanetaLocalForm
            key={editingPlaneta?.id ?? 'new'}
            initialData={editingPlaneta ?? undefined}
            idForUpdate={editingPlaneta?.id}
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
            {data.data.map((p) => (
              <PlanetaLocalCard key={p.id} planeta={p} onEdit={openEdit} />
            ))}
          </div>
          {data.meta && data.meta.last_page > 1 && (
            <ListPagination
              currentPage={data.meta.current_page}
              totalPages={data.meta.last_page}
              onPageChange={(page) => setPagina(page)}
            />
          )}
        </>
      )}
    </div>
  )
}

export default PlanetasLocalesList
