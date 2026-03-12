'use client'

import { Suspense, useState } from 'react'
import { usePlanetasSuspense } from '../hooks/usePlanetas'
import { PlanetaCard } from './PlanetaCard'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ListPagination } from '@/shared/components/ui/ListPagination'

function PlanetasListInner({ pagina, setPagina }: { pagina: number; setPagina: (fn: (p: number) => number) => void }) {
  const { data } = usePlanetasSuspense(pagina)
  if (!data?.datos?.length) return <EmptyState />
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {data.datos.map((p, i) => (
          <PlanetaCard key={i} planeta={p} />
        ))}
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

export function PlanetasList() {
  const [pagina, setPagina] = useState(1)
  return (
    <Suspense fallback={<ListGridSkeleton />}>
      <PlanetasListInner pagina={pagina} setPagina={setPagina} />
    </Suspense>
  )
}

export default PlanetasList
