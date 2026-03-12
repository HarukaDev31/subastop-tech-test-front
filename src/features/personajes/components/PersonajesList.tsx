'use client'

import { Suspense, useState } from 'react'
import { usePersonajesSuspense } from '../hooks/usePersonajes'
import { PersonajeCard } from './PersonajeCard'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ListPagination } from '@/shared/components/ui/ListPagination'

function PersonajesListInner({
  pagina,
  setPagina,
}: {
  pagina: number
  setPagina: (fn: (p: number) => number) => void
}) {
  const { data } = usePersonajesSuspense(pagina)
  if (!data?.datos?.length) return <EmptyState />

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {data.datos.map((p, i) => {
          const id = (pagina - 1) * 10 + i + 1
          return <PersonajeCard key={id} personaje={p} id={id} />
        })}
      </div>
      <ListPagination
        currentPage={pagina}
        onPageChange={(page) => setPagina(() => page)}
        hasPrev={!!data.anterior}
        hasNext={!!data.siguiente}
      />
    </div>
  )
}

export function PersonajesList() {
  const [pagina, setPagina] = useState(1)
  return (
    <Suspense fallback={<ListGridSkeleton />}>
      <PersonajesListInner pagina={pagina} setPagina={setPagina} />
    </Suspense>
  )
}

export default PersonajesList
