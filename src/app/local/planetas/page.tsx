import { PlanetasLocalesList } from '@/features/planetas-locales'

export default function LocalPlanetasPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Planetas — Base Local</h1>
      <PlanetasLocalesList />
    </div>
  )
}
