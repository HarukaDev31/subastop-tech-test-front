import { AlertCircle } from 'lucide-react'

interface Props {
  message?: string
}

export function ErrorState({ message = 'Ocurrió un error inesperado' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <AlertCircle className="h-12 w-12 text-destructive mb-4" />
      <p className="text-destructive text-lg font-semibold">Error al cargar datos</p>
      <p className="text-muted-foreground text-sm mt-2">{message}</p>
    </div>
  )
}
