'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'

const externalLinks = [
  { href: '/swapi/personajes', label: 'Personajes' },
  { href: '/swapi/planetas', label: 'Planetas' },
  { href: '/swapi/naves', label: 'Naves' },
  { href: '/swapi/peliculas', label: 'Películas' },
  { href: '/swapi/especies', label: 'Especies' },
  { href: '/swapi/vehiculos', label: 'Vehículos' },
]

const localLinks = [
  { href: '/local/planetas', label: 'Planetas' },
  { href: '/local/peliculas', label: 'Películas' },
  { href: '/local/naves', label: 'Naves' },
  { href: '/local/especies', label: 'Especies' },
  { href: '/local/vehiculos', label: 'Vehículos' },
  { href: '/local/habitantes', label: 'Habitantes' },
]

export function Navbar() {
  const pathname = usePathname()
  const isSwapi = pathname.startsWith('/swapi')
  const isLocal = pathname.startsWith('/local')

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-12 border-b border-border">
          <Link
            href="/"
            className="text-primary font-bold text-base shrink-0 hover:opacity-90 transition-opacity"
          >
            ✦ SWAPI Explorer
          </Link>
          <div className="flex gap-1 ml-auto items-center">
            <Button
              asChild
              variant={isSwapi ? 'default' : 'ghost'}
              size="sm"
            >
              <Link href="/swapi/personajes">API Externa</Link>
            </Button>
            <Button
              asChild
              variant={isLocal ? 'secondary' : 'ghost'}
              size="sm"
            >
              <Link href="/local/planetas">Base Local</Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-1 h-10 overflow-x-auto scrollbar-none">
          {isSwapi &&
            externalLinks.map(({ href, label }) => (
              <Button
                key={href}
                asChild
                variant={pathname.startsWith(href) ? 'default' : 'ghost'}
                size="sm"
                className="shrink-0"
              >
                <Link href={href}>{label}</Link>
              </Button>
            ))}

          {isLocal &&
            localLinks.map(({ href, label }) => (
              <Button
                key={href}
                asChild
                variant={pathname.startsWith(href) ? 'secondary' : 'ghost'}
                size="sm"
                className="shrink-0"
              >
                <Link href={href}>{label}</Link>
              </Button>
            ))}

          {!isSwapi && !isLocal && (
            <span className="text-muted-foreground text-sm px-2">Selecciona una sección ↗</span>
          )}
        </div>
      </div>
    </nav>
  )
}
