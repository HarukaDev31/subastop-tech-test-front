import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/personajes', destination: '/swapi/personajes', permanent: true },
      { source: '/planetas', destination: '/swapi/planetas', permanent: true },
      { source: '/naves', destination: '/swapi/naves', permanent: true },
      { source: '/peliculas', destination: '/swapi/peliculas', permanent: true },
      { source: '/especies', destination: '/swapi/especies', permanent: true },
      { source: '/vehiculos', destination: '/swapi/vehiculos', permanent: true },
      { source: '/planetas-locales', destination: '/local/planetas', permanent: true },
      { source: '/planetas-locales/nuevo', destination: '/local/planetas/nuevo', permanent: true },
    ]
  },
};

export default nextConfig;
