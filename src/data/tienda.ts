/**
 * tienda.ts — catalogo tipado de servicios comprables en /tienda
 *
 * Fuente unica de verdad compartida por la pagina de listado (/tienda), las
 * paginas de detalle/compra (auditoria-visibilidad-ia, diagnostico-ia) y el
 * endpoint de checkout (api/checkout.ts): todos importan este modulo para
 * acordar codigo, nombre, precio y tier sin duplicar datos.
 *
 * Los codigos (`code`) son los reales de Odoo (`product.template.default_code`,
 * verificados 2026-07-06 contra `03-services/*\/servicio.md` en el repo os).
 * Los importes (`netEur`/`ivaEur`/`grossEur`) estan pendientes de confirmacion
 * final del gestor/contable (ver design ADR-3 y Open Questions) antes de crear
 * los Price ID reales en Stripe (test y live).
 *
 * `priceEnvKey` es el nombre de la variable de entorno que contiene el
 * Stripe Price ID (gross, IVA incluido) correspondiente; se resuelve en
 * runtime via `runtimeEnv()` (ver src/lib/runtime-env.ts), nunca hardcodeado.
 *
 * `consultarOrigin` identifica el origen de la consulta para los servicios NO
 * comprables (kebab-case, uso interno para tracking/analytics, no es copy de
 * cara al cliente) — se pasa como `data-contact-origin` al abrir el dialogo
 * de contacto (mismo patron que el resto del sitio).
 */

/** Codigos reales de servicio, verificados contra el catalogo de Odoo. */
export type ServiceCode = 'ZNX-AUD-IA' | 'ZNX-DIAG' | 'ZNX-DEV' | 'ZNX-GEO-M' | 'ZNX-MANT-M'

/** Identificador de tier dentro de un servicio con precios escalonados. */
export type TierId = 'unico' | 'basico' | 'estandar' | 'profundo'

/** Un tramo de precio: importe neto, IVA (21%) y bruto (lo que cobra Stripe). */
export interface Tier {
  id: TierId
  /** Precio neto (sin IVA), en euros. */
  netEur: number
  /** Importe de IVA (21% del neto), en euros. */
  ivaEur: number
  /** Precio bruto (neto + IVA) — es el importe que carga el Stripe Price. */
  grossEur: number
  /** Nombre de la env var que contiene el Stripe Price ID (gross) de este tier. */
  priceEnvKey: string
}

/** Un servicio del catalogo, comprable o no. */
export interface Service {
  code: ServiceCode
  name: string
  /** Descripcion breve para la card de listado. */
  lede: string
  /** Si es false, no tiene checkout: la card enlaza a contacto. */
  buyable: boolean
  /** Tiers de precio. Vacio para servicios no comprables. */
  tiers: Tier[]
  /** Origen de consulta para servicios no comprables (data-contact-origin). */
  consultarOrigin?: string
}

/** Catalogo completo de servicios de /tienda. */
export const SERVICES: Service[] = [
  {
    code: 'ZNX-AUD-IA',
    name: 'Auditoría de Visibilidad IA',
    lede: 'Un diagnóstico cerrado de cómo te ve (o no te ve) la IA cuando alguien te busca.',
    buyable: true,
    tiers: [
      {
        id: 'unico',
        netEur: 390,
        ivaEur: 81.9,
        grossEur: 471.9,
        priceEnvKey: 'STRIPE_PRICE_AUDITORIA',
      },
    ],
  },
  {
    code: 'ZNX-DIAG',
    name: 'Diagnóstico IA + Roadmap',
    lede: 'Alcance cerrado en tres tramos: de la foto inicial al roadmap con prioridades.',
    buyable: true,
    tiers: [
      {
        id: 'basico',
        netEur: 600,
        ivaEur: 126,
        grossEur: 726,
        priceEnvKey: 'STRIPE_PRICE_DIAGNOSTICO_BASICO',
      },
      {
        id: 'estandar',
        netEur: 900,
        ivaEur: 189,
        grossEur: 1089,
        priceEnvKey: 'STRIPE_PRICE_DIAGNOSTICO_ESTANDAR',
      },
      {
        id: 'profundo',
        netEur: 1500,
        ivaEur: 315,
        grossEur: 1815,
        priceEnvKey: 'STRIPE_PRICE_DIAGNOSTICO_PROFUNDO',
      },
    ],
  },
  {
    code: 'ZNX-DEV',
    name: 'Desarrollo IA',
    lede: 'Automatizaciones y desarrollo a medida. El alcance se define contigo, no en la web.',
    buyable: false,
    tiers: [],
    consultarOrigin: 'tienda-desarrollo-ia',
  },
  {
    code: 'ZNX-GEO-M',
    name: 'Monitorización GEO mensual',
    lede: 'Seguimiento continuo de tu visibilidad en motores de IA, mes a mes.',
    buyable: false,
    tiers: [],
    consultarOrigin: 'tienda-monitorizacion-geo',
  },
  {
    code: 'ZNX-MANT-M',
    name: 'Mantenimiento IA mensual',
    lede: 'Cuidado continuo de tus automatizaciones e integraciones de IA.',
    buyable: false,
    tiers: [],
    consultarOrigin: 'tienda-mantenimiento-ia',
  },
]

/** Busca un servicio del catalogo por su codigo. Devuelve undefined si no existe. */
export function findService(code: string): Service | undefined {
  return SERVICES.find((service) => service.code === code)
}

/** Busca un tier dentro de un servicio por su id. Devuelve undefined si no existe. */
export function findTier(service: Service, tierId: string): Tier | undefined {
  return service.tiers.find((tier) => tier.id === tierId)
}
