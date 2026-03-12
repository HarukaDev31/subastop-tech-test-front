import { PeliculasLocalList } from '@/features/local-peliculas'

export default function LocalPeliculasPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Películas — Base Local</h1>
      <PeliculasLocalList />
    </div>
  )
}
