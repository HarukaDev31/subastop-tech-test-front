import { PlanetasList } from '@/features/planetas'

export default function PlanetasSwapiPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-2">Planetas</h1>
      <p className="text-gray-500 text-sm mb-6">Datos en tiempo real desde SWAPI</p>
      <PlanetasList />
    </div>
  )
}
