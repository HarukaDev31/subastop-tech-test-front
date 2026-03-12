import type { Planeta } from '../types/planeta.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  planeta: Planeta
}

export function PlanetaCard({ planeta }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-2">
        <h3 className="font-bold text-lg text-primary">{planeta.nombre}</h3>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Clima</dt>
          <dd className="capitalize">{planeta.clima}</dd>
          <dt className="text-muted-foreground">Terreno</dt>
          <dd className="capitalize">{planeta.terreno}</dd>
          <dt className="text-muted-foreground">Población</dt>
          <dd>{planeta.poblacion}</dd>
          <dt className="text-muted-foreground">Diámetro</dt>
          <dd>{planeta.diametro} km</dd>
          <dt className="text-muted-foreground">Gravedad</dt>
          <dd>{planeta.gravedad}</dd>
          <dt className="text-muted-foreground">Agua sup.</dt>
          <dd>{planeta.agua_superficial}%</dd>
        </dl>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          Residentes: {planeta.residentes.length} · Películas: {planeta.peliculas.length}
        </div>
      </CardContent>
    </Card>
  )
}
