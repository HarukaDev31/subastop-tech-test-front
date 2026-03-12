import type { Vehiculo } from '../types/vehiculo.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  vehiculo: Vehiculo
}

export function VehiculoCard({ vehiculo }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-1">
        <h3 className="font-bold text-lg text-primary">{vehiculo.nombre}</h3>
        <p className="text-muted-foreground text-sm italic">{vehiculo.modelo}</p>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Clase</dt>
          <dd className="capitalize">{vehiculo.clase_vehiculo}</dd>
          <dt className="text-muted-foreground">Fabricante</dt>
          <dd className="text-xs">{vehiculo.fabricante}</dd>
          <dt className="text-muted-foreground">Longitud</dt>
          <dd>{vehiculo.longitud} m</dd>
          <dt className="text-muted-foreground">Tripulación</dt>
          <dd>{vehiculo.tripulacion}</dd>
          <dt className="text-muted-foreground">Pasajeros</dt>
          <dd>{vehiculo.pasajeros}</dd>
        </dl>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          Pilotos: {vehiculo.pilotos.length} · Películas: {vehiculo.peliculas.length}
        </div>
      </CardContent>
    </Card>
  )
}
