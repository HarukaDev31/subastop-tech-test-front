import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-12">
      <div>
        <h1 className="text-4xl font-bold text-primary mb-2">SWAPI Explorer</h1>
        <p className="text-muted-foreground text-lg">Explorador de la galaxia Star Wars</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
        <Link href="/swapi/personajes" className="block group">
          <Card className="h-full border-primary/20 bg-card transition-colors hover:border-primary/50 hover:bg-accent/50">
            <CardHeader>
              <div className="text-4xl mb-2">🌌</div>
              <CardTitle className="text-xl text-primary group-hover:underline">
                API Externa
              </CardTitle>
              <CardDescription>
                Consulta datos en tiempo real de SWAPI: personajes, planetas, naves, películas, especies y vehículos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1 justify-center">
                {['Personajes', 'Planetas', 'Naves', 'Películas', 'Especies', 'Vehículos'].map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/local/planetas" className="block group">
          <Card className="h-full border-primary/20 bg-card transition-colors hover:border-primary/50 hover:bg-accent/50">
            <CardHeader>
              <div className="text-4xl mb-2">🗄️</div>
              <CardTitle className="text-xl text-primary group-hover:underline">
                Base Local
              </CardTitle>
              <CardDescription>
                Gestiona tu propia base de datos: crea, edita y elimina planetas, películas, naves, especies y más.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1 justify-center">
                {['Planetas', 'Películas', 'Naves', 'Especies', 'Vehículos', 'Habitantes'].map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
