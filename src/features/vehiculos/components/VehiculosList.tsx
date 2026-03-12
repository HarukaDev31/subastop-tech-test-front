'use client'

import { Suspense, useState } from 'react'
import { useVehiculosSuspense } from '../hooks/useVehiculos'
import { VehiculoCard } from './VehiculoCard'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ListGridSkeleton } from '@/shared/components/ui/ListGridSkeleton'
import { ListPagination } from '@/shared/components/ui/ListPagination'

function VehiculosListInner({ pagina, setPagina }: { pagina: number; setPagina: (fn: (p: number) => number) => void }) {
  const { data } = useVehiculosSuspense(pagina)
  if (!data?.datos?.length) return <EmptyState />
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {data.datos.map((v, i) => (
          <VehiculoCard key={i} vehiculo={v} />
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

export function VehiculosList() {
  const [pagina, setPagina] = useState(1)
  return (
    <Suspense fallback={<ListGridSkeleton />}>
      <VehiculosListInner pagina={pagina} setPagina={setPagina} />
    </Suspense>
  )
}

export default VehiculosList
