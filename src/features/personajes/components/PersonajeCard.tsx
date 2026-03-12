import type { Personaje } from '../types/personaje.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  personaje: Personaje
  id: number
}

export function PersonajeCard({ personaje, id }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-2">
        <h3 className="font-bold text-lg text-primary">{personaje.nombre}</h3>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Altura</dt>
          <dd>{personaje.altura} cm</dd>
          <dt className="text-muted-foreground">Peso</dt>
          <dd>{personaje.peso} kg</dd>
          <dt className="text-muted-foreground">Género</dt>
          <dd className="capitalize">{personaje.genero}</dd>
          <dt className="text-muted-foreground">Año nacimiento</dt>
          <dd>{personaje.anio_nacimiento}</dd>
          <dt className="text-muted-foreground">Color ojos</dt>
          <dd className="capitalize">{personaje.color_ojos}</dd>
          <dt className="text-muted-foreground">Color cabello</dt>
          <dd className="capitalize">{personaje.color_cabello}</dd>
        </dl>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          ID: {id} · Películas: {personaje.peliculas.length} · Naves: {personaje.naves.length}
        </div>
      </CardContent>
    </Card>
  )
}
