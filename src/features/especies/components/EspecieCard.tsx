import type { Especie } from '../types/especie.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  especie: Especie
}

export function EspecieCard({ especie }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-2">
        <h3 className="font-bold text-lg text-primary">{especie.nombre}</h3>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Clasificación</dt>
          <dd className="capitalize">{especie.clasificacion}</dd>
          <dt className="text-muted-foreground">Designación</dt>
          <dd className="capitalize">{especie.designacion}</dd>
          <dt className="text-muted-foreground">Altura prom.</dt>
          <dd>{especie.altura_promedio} cm</dd>
          <dt className="text-muted-foreground">Esperanza vida</dt>
          <dd>{especie.esperanza_vida}</dd>
          <dt className="text-muted-foreground">Idioma</dt>
          <dd className="capitalize">{especie.idioma}</dd>
        </dl>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          Personas: {especie.personas.length} · Películas: {especie.peliculas.length}
        </div>
      </CardContent>
    </Card>
  )
}
