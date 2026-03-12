import { NavesList } from '@/features/naves'

export default function NavesSwapiPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-2">Naves Espaciales</h1>
      <p className="text-gray-500 text-sm mb-6">Datos en tiempo real desde SWAPI</p>
      <NavesList />
    </div>
  )
}
