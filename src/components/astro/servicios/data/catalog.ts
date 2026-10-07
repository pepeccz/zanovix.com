/**
 * catalog.ts: las tres entradas del indice /servicios (paso 3, Construir).
 *
 * Cada entrada nombra el dolor del cliente tal y como lo dice la estrategia
 * (§3, dolores 1 a 3), una linea de lo que construimos y su pagina. El orden
 * sigue el de la estrategia.
 */
export interface ServiceEntry {
  name: string
  /** Dolor en palabras del cliente (estrategia §3). */
  pain: string
  /** Una linea de lo que construimos. */
  build: string
  href: string
}

export const SERVICE_CATALOG: ServiceEntry[] = [
  {
    name: 'Web y visibilidad',
    pain: 'No me encuentran donde ahora se busca.',
    build:
      'Webs a medida, rápidas y claras, preparadas para que te entiendan los buscadores y los asistentes de IA.',
    href: '/servicios/diseno-desarrollo-web',
  },
  {
    name: 'Automatización e IA',
    pain: 'Mi equipo hace a mano lo que ya no hace falta hacer a mano.',
    build:
      'Automatizaciones entre las herramientas que ya usas e IA implantada donde de verdad ahorra trabajo.',
    href: '/servicios/automatizacion-e-ia',
  },
  {
    name: 'Software a medida y migraciones',
    pain: 'Mis herramientas se han quedado cortas.',
    build:
      'Herramientas hechas para tu proceso y migración de tus datos de un sistema a otro.',
    href: '/servicios/software-a-medida',
  },
]
