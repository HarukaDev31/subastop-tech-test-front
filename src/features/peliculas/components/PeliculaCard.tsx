import type { Pelicula } from '../types/pelicula.types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Props {
  pelicula: Pelicula
}

export function PeliculaCard({ pelicula }: Props) {
  return (
    <Card className="transition-colors hover:border-primary/50">
      <CardHeader className="pb-2 flex flex-row items-start justify-between gap-2">
        <h3 className="font-bold text-lg text-primary">{pelicula.titulo}</h3>
        <span className="shrink-0 rounded bg-primary text-primary-foreground text-xs font-bold px-2 py-1">
          Ep. {pelicula.episodio_id}
        </span>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-3">
          <dt className="text-muted-foreground">Director</dt>
          <dd>{pelicula.director}</dd>
          <dt className="text-muted-foreground">Productor</dt>
          <dd className="text-xs">{pelicula.productor}</dd>
          <dt className="text-muted-foreground">Estreno</dt>
          <dd>{pelicula.fecha_estreno}</dd>
        </dl>
        <p className="text-muted-foreground text-xs italic line-clamp-3">{pelicula.texto_apertura}</p>
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
          Personajes: {pelicula.personajes.length} · Planetas: {pelicula.planetas.length} · Naves: {pelicula.naves.length}
        </div>
      </CardContent>
    </Card>
  )
}
