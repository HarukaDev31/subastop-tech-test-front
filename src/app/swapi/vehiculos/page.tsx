import { VehiculosList } from '@/features/vehiculos'

export default function VehiculosSwapiPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-2">Vehículos</h1>
      <p className="text-gray-500 text-sm mb-6">Datos en tiempo real desde SWAPI</p>
      <VehiculosList />
    </div>
  )
}
