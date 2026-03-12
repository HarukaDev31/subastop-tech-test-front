'use client'

import { Suspense, useState } from 'react'
import { usePeliculasSuspense } from '../hooks/usePeliculas'
import { PeliculaCard } from './PeliculaCard'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ListPagination } from '@/shared/components/ui/ListPagination'

function PeliculasListInner({ pagina, setPagina }: { pagina: number; setPagina: (fn: (p: number) => number) => void }) {
  const { data } = usePeliculasSuspense(pagina)
  if (!data?.datos?.length) return <EmptyState />
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {data.datos.map((p, i) => (
          <PeliculaCard key={i} pelicula={p} />
        ))}
      </div>
      {(data.anterior || data.siguiente) && (
        <ListPagination
          currentPage={pagina}
          onPageChange={(page) => setPagina(() => page)}
          hasPrev={!!data.anterior}
          hasNext={!!data.siguiente}
        />
      )}
    </div>
  )
}

export function PeliculasList() {
  const [pagina, setPagina] = useState(1)
  return (
    <Suspense fallback={<ListGridSkeleton gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8" />}>
      <PeliculasListInner pagina={pagina} setPagina={setPagina} />
    </Suspense>
  )
}

export default PeliculasList
