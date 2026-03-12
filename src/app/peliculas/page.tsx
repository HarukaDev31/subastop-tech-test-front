import { PeliculasList } from '@/features/peliculas'

export default function PeliculasPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Películas</h1>
      <PeliculasList />
    </div>
  )
}
