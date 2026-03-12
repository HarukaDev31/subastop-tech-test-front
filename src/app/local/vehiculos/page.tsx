import { VehiculosLocalList } from '@/features/local-vehiculos'

export default function LocalVehiculosPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Vehículos — Base Local</h1>
      <VehiculosLocalList />
    </div>
  )
}
