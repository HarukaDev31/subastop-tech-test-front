import type { Nave } from '../types/nave.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  nave: Nave
}

export function NaveCard({ nave }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-1">
        <h3 className="font-bold text-lg text-primary">{nave.nombre}</h3>
        <p className="text-muted-foreground text-sm italic">{nave.modelo}</p>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Clase</dt>
          <dd className="capitalize">{nave.clase_nave}</dd>
          <dt className="text-muted-foreground">Fabricante</dt>
          <dd className="text-xs">{nave.fabricante}</dd>
          <dt className="text-muted-foreground">Longitud</dt>
          <dd>{nave.longitud} m</dd>
          <dt className="text-muted-foreground">Tripulación</dt>
          <dd>{nave.tripulacion}</dd>
          <dt className="text-muted-foreground">Pasajeros</dt>
          <dd>{nave.pasajeros}</dd>
          <dt className="text-muted-foreground">Hiperimpulsor</dt>
          <dd>{nave.clasificacion_hiperimpulsor}</dd>
        </dl>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          Pilotos: {nave.pilotos.length} · Películas: {nave.peliculas.length}
        </div>
      </CardContent>
    </Card>
  )
}
