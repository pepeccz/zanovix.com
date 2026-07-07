/**
 * api/checkout.ts — endpoint SSR de checkout (POST)
 *
 * Recibe el formulario de compra de las paginas de detalle de /tienda
 * (auditoria-visibilidad-ia, diagnostico-ia), valida servicio/tier/consentimiento
 * y crea una Stripe Checkout Session. Redirige siempre con 303: a Stripe en
 * exito, o a la pagina de origen con ?error=<code> en cualquier fallo (ver
 * design ADR-2/ADR-4, spec stripe-checkout).
 *
 * Ruta on-demand (prerender = false), igual que api/lead.ts. No hay clave
 * publicable: el formulario es un POST nativo, sin Stripe.js en el cliente.
 *
 * Contrato de error unico (spec Rev 4): NUNCA se devuelve un cuerpo 422/500.
 * Todo fallo redirige (303) a la pagina de detalle de origen con
 * ?error=<code> (y &tier=<tier> para Diagnostico), derivada del service_code
 * ya validado. Solo cuando el service_code en si no se puede resolver cae a
 * /tienda?error=invalid_service (no hay pagina de detalle a la que volver).
 */

import type { APIRoute } from 'astro'
import { findService, findTier, type Service } from '../../data/tienda'
import { getStripeClient } from '../../lib/stripe'
import { runtimeEnv } from '../../lib/runtime-env'

export const prerender = false

// ─── Lectura del cuerpo (JSON o form-urlencoded sin JS) ────────────────────

interface RawCheckout {
  serviceCode: string
  tier: string
  consent: boolean
  idempotencyToken: string
}

async function readBody(request: Request): Promise<RawCheckout> {
  const ct = request.headers.get('content-type') || ''

  if (ct.includes('application/json')) {
    const data = (await request.json()) as Record<string, unknown>
    return {
      serviceCode: String(data.service_code ?? ''),
      tier: String(data.tier ?? ''),
      consent: data.consent === true || data.consent === 'on' || data.consent === 'true',
      idempotencyToken: String(data.idempotency_token ?? ''),
    }
  }

  // Fallback sin JS: form-urlencoded (POST nativo del <form>), mismo patron
  // que api/lead.ts.
  const form = await request.formData()
  const get = (k: string) => String(form.get(k) ?? '')
  return {
    serviceCode: get('service_code'),
    tier: get('tier'),
    consent: form.get('consent') === 'on' || form.get('consent') === 'true',
    idempotencyToken: get('idempotency_token'),
  }
}

// ─── Construccion de la URL de retorno (pagina de origen) ──────────────────

/**
 * URL de error hacia la pagina de detalle de la que vino la compra, segun el
 * servicio validado. Orden de query params fijo: error primero, tier despues
 * (?error=<code>&tier=<tier>), tal cual la cita literal del spec/design —
 * antes el helper anterior anteponia tier por como componia las dos partes
 * (detailPageUrl + withError), aunque el orden no afecta a la lectura via
 * URLSearchParams en las paginas de detalle, se normaliza para que la URL
 * generada coincida con el contrato documentado. Diagnostico preserva el
 * tier (crudo si vino invalido, validado en el resto de casos); Auditoria
 * nunca lleva tier.
 */
function errorRedirectUrl(service: Service, code: string, tierId?: string): string {
  const base = service.code === 'ZNX-DIAG' ? '/tienda/diagnostico-ia' : '/tienda/auditoria-visibilidad-ia'
  const params = new URLSearchParams()
  params.set('error', code)
  if (service.code === 'ZNX-DIAG' && tierId) {
    params.set('tier', tierId)
  }
  return `${base}?${params.toString()}`
}

// ─── Handler ────────────────────────────────────────────────────────────────

export const POST: APIRoute = async ({ request, site, redirect }) => {
  let body: RawCheckout
  try {
    body = await readBody(request)
  } catch {
    // No se pudo ni leer el service_code: no hay pagina de detalle a la que volver.
    return redirect('/tienda?error=invalid_service', 303)
  }

  const service = findService(body.serviceCode)
  if (!service || !service.buyable) {
    return redirect('/tienda?error=invalid_service', 303)
  }

  // Tier invalido/manipulado: se preserva el valor enviado (aunque sea
  // invalido) en la redireccion, para no perder la seleccion del comprador.
  const tier = findTier(service, body.tier)
  if (!tier) {
    return redirect(errorRedirectUrl(service, 'invalid_service', body.tier), 303)
  }

  // A partir de aqui service/tier ya son validos: toda redireccion de error
  // usa el tier validado (no el crudo).
  if (!body.consent) {
    return redirect(errorRedirectUrl(service, 'consent_required', tier.id), 303)
  }

  try {
    const priceId = runtimeEnv(tier.priceEnvKey)
    if (!priceId) {
      throw new Error(`Falta la variable de entorno ${tier.priceEnvKey}: no se puede crear el checkout.`)
    }

    const stripe = getStripeClient()
    const consentTs = new Date().toISOString()
    const base = site ?? new URL(request.url)

    const successUrl = new URL(
      `/tienda/gracias?service=${encodeURIComponent(service.code)}&tier=${encodeURIComponent(tier.id)}`,
      base,
    ).href
    const cancelUrl = new URL(
      `/tienda/cancelado?service=${encodeURIComponent(service.code)}&tier=${encodeURIComponent(tier.id)}`,
      base,
    ).href

    const session = await stripe.checkout.sessions.create(
      {
        mode: 'payment',
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: successUrl,
        cancel_url: cancelUrl,
        locale: 'es',
        billing_address_collection: 'required',
        tax_id_collection: { enabled: true },
        metadata: {
          service_code: service.code,
          tier: tier.id,
          net_eur: String(tier.netEur),
          iva_eur: String(tier.ivaEur),
          gross_eur: String(tier.grossEur),
          service_name: service.name,
          consent_withdrawal_waiver: 'true',
          consent_ts: consentTs,
        },
      },
      body.idempotencyToken ? { idempotencyKey: body.idempotencyToken } : undefined,
    )

    if (!session.url) {
      throw new Error('Stripe no devolvio una URL de sesion de checkout.')
    }

    return redirect(session.url, 303)
  } catch (err) {
    // Stripe inalcanzable, env mal configurada, o cualquier otro fallo: no se
    // cobra y no se deja un estado ambiguo. Catch-all unico (spec Rev 4).
    // Visibilidad operativa (micro-fix, sin datos sensibles): nunca se loguea
    // STRIPE_SECRET_KEY ni el idempotency_token, solo lo minimo para poder
    // diagnosticar el fallo de pago en los logs del servidor.
    console.error('[checkout] fallo al crear la sesion de Stripe', {
      service_code: service.code,
      tier: tier.id,
      error: err instanceof Error ? err.message : String(err),
    })
    return redirect(errorRedirectUrl(service, 'stripe_unavailable', tier.id), 303)
  }
}
