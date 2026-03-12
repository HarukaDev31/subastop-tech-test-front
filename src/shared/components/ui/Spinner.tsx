import { cn } from '@/lib/utils'

interface Props {
  className?: string
}

export function Spinner({ className }: Props) {
  return (
    <div className={cn('flex justify-center items-center py-20', className)}>
      <div className="h-10 w-10 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
    </div>
  )
}
