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

/**
 * Codigos reales de servicio, verificados contra el catalogo de Odoo.
 *
 * `ZNX-AUD-N8N` es un codigo PLACEHOLDER (BD-N2): pendiente de verificacion
 * del `default_code` real en Odoo antes de ir a produccion. No bloquea el
 * codigo de F1-F4, solo la correccion del catalogo antes de go-live.
 */
export type ServiceCode = 'ZNX-AUD-IA' | 'ZNX-DIAG' | 'ZNX-DEV' | 'ZNX-GEO-M' | 'ZNX-MANT-M' | 'ZNX-AUD-N8N'

/** Identificador de tier dentro de un servicio con precios escalonados. */
export type TierId = 'unico' | 'basico' | 'estandar' | 'profundo'

/**
 * Un tramo de precio: importe neto, IVA (21%) y bruto (lo que cobra Stripe).
 *
 * Los tres importes son opcionales para soportar servicios con
 * `pricingPending: true` (precio aun no definido por el gestor, ver
 * `Service.pricingPending`): ese servicio declara tiers sin ningun importe.
 * El invariante de catalogo (ver mas abajo) garantiza en runtime que un
 * servicio sin `pricingPending` SIEMPRE tiene los tres importes definidos en
 * todos sus tiers — la relajacion del tipo aqui no relaja esa garantia real.
 */
export interface Tier {
  id: TierId
  /** Precio neto (sin IVA), en euros. Ausente si el servicio tiene pricingPending. */
  netEur?: number
  /** Importe de IVA (21% del neto), en euros. Ausente si el servicio tiene pricingPending. */
  ivaEur?: number
  /** Precio bruto (neto + IVA) — es el importe que carga el Stripe Price. Ausente si pricingPending. */
  grossEur?: number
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
  /**
   * Si es true, este servicio es comprable pero su precio aun no esta
   * definido (gestor pendiente): sus tiers no declaran importes y las
   * paginas que lo leen muestran la copia canonica de "pendiente" en vez de
   * un precio. Ausente/false = precio cerrado normal.
   */
  pricingPending?: boolean
  /** Ruta de la pagina de detalle/compra de este servicio. Requerido cuando
   * `buyable` es true (el invariante de catalogo lo exige). */
  detailPath?: string
  /** Copia de "¿Que pasa ahora?" para la pagina de gracias, especifica de
   * este servicio. Requerido para todo servicio comprable. */
  nextStepsCopy?: string
}

/** Catalogo completo de servicios de /tienda. */
export const SERVICES: Service[] = [
  {
    code: 'ZNX-AUD-IA',
    name: 'Auditoría de Visibilidad IA',
    lede: 'Un diagnóstico cerrado de cómo te ve (o no te ve) la IA cuando alguien te busca.',
    buyable: true,
    detailPath: '/tienda/auditoria-visibilidad-ia',
    nextStepsCopy:
      'En breve recibirás un correo para arrancar el onboarding de la auditoría: te pediremos acceso a lo mínimo necesario (analítica, ficha de Google) y coordinaremos la llamada donde te presentamos el informe.',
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
    detailPath: '/tienda/diagnostico-ia',
    nextStepsCopy:
      'Te escribiremos para enviarte el cuestionario previo (15 minutos) y coordinar la reunión de descubrimiento donde miramos tus procesos a fondo.',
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
    code: 'ZNX-AUD-N8N',
    name: 'Auditoría de adopción N8N',
    lede: 'Inventario y puntuación de tus flujos N8N, con la cuota de mantenimiento ya calculada.',
    buyable: true,
    // Precio por tramos segun numero de flujos: brackets y cifras aun sin
    // definir por el gestor (BD-N1). Los tiers solo declaran id + priceEnvKey,
    // sin ningun importe (el invariante de catalogo lo exige mientras
    // pricingPending es true).
    pricingPending: true,
    detailPath: '/tienda/auditoria-adopcion-n8n',
    nextStepsCopy:
      'Te escribiremos para coordinar el acceso a tu instancia de N8N y arrancar la auditoría: inventario y puntuación de cada flujo, copias de seguridad y monitorización montadas, y la cuota de mantenimiento ya calculada con datos reales.',
    tiers: [
      {
        id: 'basico',
        priceEnvKey: 'STRIPE_PRICE_AUDN8N_BASICO',
      },
      {
        id: 'estandar',
        priceEnvKey: 'STRIPE_PRICE_AUDN8N_ESTANDAR',
      },
      {
        id: 'profundo',
        priceEnvKey: 'STRIPE_PRICE_AUDN8N_PROFUNDO',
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
    lede: 'Monitorización, copias de seguridad y resolución de incidencias de tus flujos N8N, con la cuota calculada tras la auditoría de adopción.',
    buyable: false,
    tiers: [],
    consultarOrigin: 'tienda-mantenimiento-n8n',
  },
]

/**
 * Invariante de catalogo (design ADR-N1), verificado a la carga del modulo:
 *
 * 1. `pricingPending !== true` => todos los tiers del servicio tienen los
 *    tres importes definidos (netEur, ivaEur, grossEur).
 * 2. `pricingPending === true` => ningun tier del servicio declara importes.
 * 3. `buyable === true` => `detailPath` esta definido (garantiza que el
 *    checkout y el listado siempre tienen una pagina de origen a la que
 *    volver en caso de error).
 *
 * IMPORTANTE (residuo documentado, spec Rev 3): esta asercion corre al
 * primer import del modulo en runtime, NO en build time. Bajo
 * `output: 'server'` con el adaptador Node, `astro build` no ejecuta codigo
 * de nivel superior de modulos SSR y `astro check` es solo estatico —
 * ninguno de los dos dispara esta comprobacion. Se dispara en el primer
 * arranque del proceso servidor / primer ejercicio de la tienda en runtime,
 * no literalmente en la primera peticion HTTP. Radio de impacto: todo
 * importador del catalogo (paginas de /tienda* y api/checkout.ts). Ver
 * runbook para el paso de verificacion manual pre-lanzamiento.
 */
for (const service of SERVICES) {
  if (service.pricingPending === true) {
    const hasAnyAmount = service.tiers.some(
      (tier) => tier.netEur !== undefined || tier.ivaEur !== undefined || tier.grossEur !== undefined,
    )
    if (hasAnyAmount) {
      throw new Error(
        `Catálogo inconsistente: ${service.code} tiene pricingPending=true pero declara algún importe en un tier.`,
      )
    }
  } else {
    const missingAmount = service.tiers.some(
      (tier) => tier.netEur === undefined || tier.ivaEur === undefined || tier.grossEur === undefined,
    )
    if (missingAmount) {
      throw new Error(
        `Catálogo inconsistente: ${service.code} no tiene pricingPending pero le falta algún importe en un tier.`,
      )
    }
  }
  if (service.buyable && !service.detailPath) {
    throw new Error(`Catálogo inconsistente: ${service.code} es comprable pero no tiene detailPath.`)
  }
}

/** Busca un servicio del catalogo por su codigo. Devuelve undefined si no existe. */
export function findService(code: string): Service | undefined {
  return SERVICES.find((service) => service.code === code)
}

/** Busca un tier dentro de un servicio por su id. Devuelve undefined si no existe. */
export function findTier(service: Service, tierId: string): Tier | undefined {
  return service.tiers.find((tier) => tier.id === tierId)
}

/**
 * Formatea euros en es-ES; solo muestra decimales cuando el importe los
 * tiene de verdad (390 -> "390 €", 471.9 -> "471,90 €"), igual que el
 * ejemplo del design ("390 € + 21% IVA (471,90 €)"). Fuente unica: cada
 * pagina que lee importes de tier importa esta funcion en vez de duplicarla.
 */
export function formatEur(amount: number): string {
  const hasCents = Math.round(amount * 100) % 100 !== 0
  return `${new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount)} €`
}

/**
 * Copia canonica de "precio pendiente" para contextos de LISTADO (card de
 * `/tienda`), verbatim del design (contrato de copia pendiente, fuente unica
 * citada por el spec). No usar en la pagina de detalle: ver
 * `DETAIL_PENDING_STATUS_LABEL`.
 */
export const PRICE_PENDING_LABEL = 'Precio por número de flujos · pendiente de definición'

/**
 * Copia canonica de "precio pendiente" para la nota de estado no interactiva
 * (`role="status"`) que sustituye al boton de compra en la pagina de
 * DETALLE mientras `pricingPending` es true, verbatim del design. Distinta
 * de `PRICE_PENDING_LABEL` (listado): fuente unica citada tanto por F2
 * (listado) como por F3 (detalle del audit N8N).
 */
export const DETAIL_PENDING_STATUS_LABEL =
  'Precio por número de flujos, pendiente de confirmación; disponible próximamente'
