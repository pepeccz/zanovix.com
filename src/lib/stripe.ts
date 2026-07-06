/**
 * stripe.ts — cliente Stripe singleton (server-only)
 *
 * Lee `STRIPE_SECRET_KEY` con `runtimeEnv` (ver src/lib/runtime-env.ts): en
 * produccion toma el valor real del proceso, en dev cae al .env de Vite. No
 * hay clave publicable (publishable key) en este proyecto: el checkout es un
 * formulario POST que crea la sesion en el servidor y redirige (ver design
 * ADR-2/ADR-4), asi que el cliente nunca necesita Stripe.js.
 *
 * SERVER-ONLY: solo debe importarse desde rutas SSR (api/checkout.ts). Nunca
 * desde codigo de cliente. La clave nunca se loguea ni se expone en la
 * respuesta.
 */

import Stripe from 'stripe'
import { runtimeEnv } from './runtime-env'

let client: Stripe | undefined

/**
 * Devuelve el cliente Stripe, creandolo la primera vez (lazy singleton).
 * Lanza si `STRIPE_SECRET_KEY` no esta configurada: sin clave no hay
 * checkout posible, y fallar rapido aqui evita crear sesiones a medias.
 */
export function getStripeClient(): Stripe {
  if (client) {
    return client
  }

  const secretKey = runtimeEnv('STRIPE_SECRET_KEY')
  if (!secretKey) {
    throw new Error(
      'Falta STRIPE_SECRET_KEY en el entorno: no se puede crear el cliente de Stripe.',
    )
  }

  client = new Stripe(secretKey)
  return client
}
