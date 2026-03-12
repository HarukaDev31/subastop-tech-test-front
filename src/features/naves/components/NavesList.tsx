'use client'

import { Suspense, useState } from 'react'
import { useNavesSuspense } from '../hooks/useNaves'
import { NaveCard } from './NaveCard'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ListPagination } from '@/shared/components/ui/ListPagination'

function NavesListInner({ pagina, setPagina }: { pagina: number; setPagina: (fn: (p: number) => number) => void }) {
  const { data } = useNavesSuspense(pagina)
  if (!data?.datos?.length) return <EmptyState />
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {data.datos.map((n, i) => (
          <NaveCard key={i} nave={n} />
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

export function NavesList() {
  const [pagina, setPagina] = useState(1)
  return (
    <Suspense fallback={<ListGridSkeleton gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8" />}>
      <NavesListInner pagina={pagina} setPagina={setPagina} />
    </Suspense>
  )
}

export default NavesList
