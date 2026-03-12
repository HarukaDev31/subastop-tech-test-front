'use client'

import { useDeletePlanetaLocal } from '../hooks/usePlanetaLocalMutations'
import type { PlanetaLocal } from '../types/planeta-local.types'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Props {
  planeta: PlanetaLocal
  onEdit?: (planeta: PlanetaLocal) => void
}

export function PlanetaLocalCard({ planeta, onEdit }: Props) {
  const { mutate: eliminar, isPending } = useDeletePlanetaLocal()

  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-2">
        <h3 className="font-bold text-lg text-primary">{planeta.name}</h3>
      </CardHeader>
      <CardContent className="pb-2">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Clima</dt>
          <dd className="capitalize">{planeta.climate ?? '—'}</dd>
          <dt className="text-muted-foreground">Terreno</dt>
          <dd className="capitalize">{planeta.terrain ?? '—'}</dd>
          <dt className="text-muted-foreground">Población</dt>
          <dd>{planeta.population?.toLocaleString() ?? '—'}</dd>
          <dt className="text-muted-foreground">Habitantes</dt>
          <dd>{planeta.inhabitants_count ?? planeta.inhabitants?.length ?? 0}</dd>
        </dl>
      </CardContent>
      <CardFooter className="flex gap-2">
        {onEdit && (
          <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit(planeta)}>
            Editar
          </Button>
        )}
        <Button
          variant="destructive"
          size="sm"
          className={onEdit ? 'flex-1' : 'w-full'}
          onClick={() => eliminar(planeta.id)}
          disabled={isPending}
        >
          {isPending ? 'Eliminando…' : 'Eliminar'}
        </Button>
      </CardFooter>
    </Card>
  )
}
