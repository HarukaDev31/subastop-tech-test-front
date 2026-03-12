import { PersonajesList } from '@/features/personajes'

export default function PersonajesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Personajes</h1>
      <PersonajesList />
    </div>
  )
}
