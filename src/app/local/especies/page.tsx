import { EspeciesLocalList } from '@/features/local-especies'

export default function LocalEspeciesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Especies — Base Local</h1>
      <EspeciesLocalList />
    </div>
  )
}
