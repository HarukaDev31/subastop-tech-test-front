import { Inbox } from 'lucide-react'

interface Props {
  message?: string
}

export function EmptyState({ message = 'No hay datos disponibles' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Inbox className="h-12 w-12 text-muted-foreground mb-4" />
      <p className="text-muted-foreground text-lg">Sin resultados</p>
      <p className="text-muted-foreground/80 text-sm mt-2">{message}</p>
    </div>
  )
}
