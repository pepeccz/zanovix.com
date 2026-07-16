# Runbook: lanzamiento de la tienda (/tienda)

Este documento es el runbook manual (no-código) que la spec `odoo-manual-entry-runbook`
exige antes de cobrar en producción con la tienda de servicios (`/tienda`). Recoge lo
que falta configurar en Stripe, las variables de entorno pendientes, el checklist
manual de pre-lanzamiento, el procedimiento de alta manual en Odoo tras cada pago, y
los bloqueos de negocio abiertos. Dueño de todos los pasos marcados como manuales:
Pepe. Fuente: spec Rev 4 (`sdd/tienda-servicios/spec`) y design Rev 4
(`sdd/tienda-servicios/design`) — cada sección cita el requirement/ADR del que sale.

> Todo lo que sigue está sacado literalmente de spec/design. Donde spec/design no
> especifican un detalle, el paso se marca **[Sugerido]** en vez de inventarse un
> número o una fecha.

## Quick path (orden recomendado antes de vender)

1. Completar la configuración de Stripe en modo TEST (sección 1) y cargar las env
   vars de TEST (sección 2).
2. Ejecutar el checklist manual completo (sección 3) contra TEST.
3. Confirmar BD-2 (importes brutos) y BD-3 (revisión legal) — sección 4.
4. Repetir la configuración de Stripe en modo LIVE, cargar las env vars de LIVE, y
   volver a pasar el checklist manual contra LIVE antes de publicar precios reales.
5. Verificar que el toggle de email de pago recibido está activo en TEST y LIVE
   (sección 1) — sin él, el comprador no recibe ningún recibo.

## 1. Configuración de Stripe (BD-1 — bloqueante, dueño: Pepe)

Fuente: tasks `BD-1`, design "Migration / Rollout".

- [ ] Crear el producto **Auditoría de Visibilidad IA** con **1 Price** (bruto,
      IVA incluido) en modo **TEST**.
- [ ] Crear el producto **Diagnóstico IA + Roadmap** con **3 Prices** (uno por
      tier: Básico, Estándar, Profundo; bruto, IVA incluido) en modo **TEST**.
- [ ] Repetir ambos productos y los 4 Prices en modo **LIVE**.
- [ ] Activar **Configuración → Emails → "Pagos correctos" ("Successful
      payments")** en modo **TEST**.
- [ ] Activar el mismo toggle en modo **LIVE**.
- [ ] Verificar el toggle con una compra de prueba en cada entorno (TEST y LIVE)
      antes de dar por cerrado este punto — design es explícito: sin este toggle
      "buyers get NO receipt email at all".

Los importes exactos de cada Price dependen de BD-2 (sección 4) — no crear los
Price IDs **LIVE** hasta que el gestor confirme los brutos.

## 2. Variables de entorno (T1.4)

Fuente: `src/lib/stripe.ts`, `src/data/tienda.ts`, design "File Changes" (`.env` /
deploy env). Estas variables se leen en runtime vía `runtimeEnv()`
(`src/lib/runtime-env.ts`) — cambiar su valor en el servidor de producción requiere
reiniciar el proceso, no reconstruir el sitio.

| Variable | Contenido | Servicio / tier |
|---|---|---|
| `STRIPE_SECRET_KEY` | Clave secreta de Stripe (TEST o LIVE según entorno) | — |
| `STRIPE_PRICE_AUDITORIA` | Price ID (bruto) | Auditoría de Visibilidad IA (`ZNX-AUD-IA`, tier `unico`) |
| `STRIPE_PRICE_DIAGNOSTICO_BASICO` | Price ID (bruto) | Diagnóstico IA + Roadmap (`ZNX-DIAG`), tier `basico` |
| `STRIPE_PRICE_DIAGNOSTICO_ESTANDAR` | Price ID (bruto) | Diagnóstico IA + Roadmap (`ZNX-DIAG`), tier `estandar` |
| `STRIPE_PRICE_DIAGNOSTICO_PROFUNDO` | Price ID (bruto) | Diagnóstico IA + Roadmap (`ZNX-DIAG`), tier `profundo` |

- [ ] Cargar las 5 variables en el entorno de despliegue de **TEST** con los
      Price IDs creados en la sección 1.
- [ ] Repetir para **LIVE** una vez BD-2 esté confirmado y los Price IDs LIVE
      existan.
- No existe `PUBLIC_SITE_URL`: las URLs absolutas de éxito/cancelación usan
  `site` del contexto SSR (`Astro.site`, ya configurado en `astro.config.mjs`)
  — no hace falta ninguna variable adicional para esto.

## 3. Checklist manual de pre-lanzamiento (T5.3)

Fuente: design "Testing Strategy" (tabla "Manual (pre-launch checklist)"), más las
adiciones de T3.7 (noindex/sitemap) y T3.8 (navegación por teclado). Ejecutar
completo contra TEST antes de ir a LIVE, y repetir contra LIVE antes del primer
cobro real.

### 3.1 Flujo de compra

- [ ] Compra feliz en modo TEST de la Auditoría de Visibilidad IA — sesión de
      Stripe creada, redirección a `/tienda/gracias?service=ZNX-AUD-IA&tier=unico`.
- [ ] Compra feliz en modo TEST de cada tier del Diagnóstico (`basico`,
      `estandar`, `profundo`) — mismo resultado, `service=ZNX-DIAG&tier=<tier>`.
- [ ] Compra sin JS (JavaScript desactivado en el navegador) — el formulario POST
      nativo debe completar el flujo igual (design ADR-4: el checkout funciona sin
      JS por diseño).
- [ ] Dejar la casilla de consentimiento sin marcar y enviar — debe redirigir
      (303) a la página de detalle de origen con `?error=consent_required` (y
      `&tier=<tier>` en Diagnóstico), mostrando el aviso de error y **preservando
      la selección de tier** del comprador.
- [ ] Abandonar el checkout en Stripe (botón atrás/cerrar) — debe aterrizar en
      `/tienda/cancelado?service=<code>&tier=<tier>`, sin cargo, con el enlace de
      vuelta correcto a la página de detalle.
- [ ] Enviar un POST crudo con un `tier` manipulado/inválido para un
      `service_code` válido — debe redirigir a la página de detalle de origen con
      `?error=invalid_service&tier=<tier-enviado>`, mostrando el aviso de error.
- [ ] Enviar un POST crudo con un `service_code` desconocido o inválido — debe
      redirigir a `/tienda?error=invalid_service`, con el banner de error visible
      en el listado (no hay página de detalle a la que volver).
- [ ] Abrir `/tienda/cancelado` con `service`/`tier` ausentes o manipulados —
      debe mostrar el enlace de fallback genérico a `/tienda`, sin error.
- [ ] Doble clic en el botón de envío (mismo render de página) — debe crearse
      **una sola** sesión de Stripe, sin cargo duplicado (verificar en el
      dashboard de Stripe).
- [ ] Completar o abandonar un checkout, pulsar "atrás" para volver a la página
      de detalle, y enviar de nuevo — este es un intento **distinto** (nuevo
      token de idempotencia por ser un render SSR fresco); confirmar que no se
      trata como un duplicado silencioso y que `Cache-Control: no-store` evita
      que el navegador sirva una página cacheada obsoleta.

### 3.2 Noindex y sitemap (adiciones T3.7)

- [ ] Comprobar que `/tienda/gracias` y `/tienda/cancelado` sirven
      `<meta name="robots" content="noindex">` en el `<head>` (vía la prop
      `robots` de `PageLayout`, ver design "Interfaces/Contracts").
- [ ] Comprobar que `/tienda/gracias` y `/tienda/cancelado` **NO** aparecen en el
      sitemap generado (`astro.config.mjs`, filtro de sitemap) — son páginas
      por-transacción sin valor SEO propio.

### 3.3 Navegación solo con teclado (T3.8 — walkthrough manual, dueño: Pepe)

- [ ] En `/tienda/auditoria-visibilidad-ia`: tabular por el precio, la casilla de
      consentimiento y el botón de compra — todos los controles deben ser
      enfocables y operables sin ratón.
- [ ] En `/tienda/diagnostico-ia`: repetir el recorrido para cada uno de los 3
      formularios de tier (Básico/Estándar/Profundo) de forma independiente.

## 4. Bloqueos de negocio abiertos (no bloquean el código, sí el go-live)

Fuente: tasks "Blocking External Dependencies".

| ID | Bloqueo | A qué afecta |
|---|---|---|
| BD-2 | Confirmación del gestor/contable de los importes brutos (Auditoría 471,90 €; Diagnóstico 726 / 1.089 / 1.815 €) | El aviso "pendiente de verificación final con el gestor" ya figura junto al precio en las dos páginas de detalle y en el listado (`/tienda`); BD-2 confirma los importes brutos en sí, lo que permite retirar el aviso y crear los Price IDs **LIVE** (sección 1) para el go-live |
| BD-3 | Revisión por un abogado (no-IA) del contenido de `/condiciones-de-contratacion` | Solo bloquea el go-live; la página ya existe y está publicada en estado de borrador marcado (`.draft-notice`), lista para esa revisión |

- [ ] BD-2 confirmado por el gestor.
- [ ] BD-3 revisado y aprobado por el abogado; retirar el aviso de borrador de
      `/condiciones-de-contratacion` una vez aprobado.

## 5. Alta manual del pedido en Odoo tras el pago

Fuente: spec/design, dominio `odoo-manual-entry-runbook` ("Manual Order-Entry
Procedure"). No existe webhook Stripe→Odoo en v1 — ningún paso de este flujo es
automático.

1. Tras un pago correcto, Pepe revisa el **dashboard de Stripe**.
2. Antes de crear el pedido, comprueba si ya existe otra sesión con la misma
   metadata derivada del token de idempotencia — esto actúa como respaldo contra
   una entrada duplicada en Odoo.
3. Crea manualmente el pedido/factura de venta en **Odoo**, usando el NIF/CIF
   recogido por Stripe vía `tax_id_collection` (necesario para facturas B2B).
4. Dispara el alta de onboarding que corresponda:
   - **Auditoría de Visibilidad IA** → flujo `onboarding-auditoria-pagada`.
   - **Diagnóstico IA + Roadmap** (cualquier tier) → cuestionario previo +
     reunión de descubrimiento.
5. **[Sugerido — hipótesis del spec, confirmar con Pepe]** la factura en Odoo
   debería emitirse el mismo día hábil del pago.

La página `/tienda/gracias` es solo orientación informativa para el comprador — no
es el registro de compra. El registro de verdad es el dashboard de Stripe,
cruzado a mano contra Odoo siguiendo este mismo procedimiento (design ADR-5).

## Fuera de alcance (v1, no construir)

Webhook Stripe→Odoo, suscripciones/recurrentes, configurador de rango de precio,
portal de cliente, email de confirmación propio, sincronización de precio entre
repos os↔web, Stripe Tax (cálculo automático de impuestos — distinto de
`tax_id_collection`, que sí está en alcance).

## Siguiente paso

Con este runbook y el checklist manual completos, el único trabajo que queda
antes de cobrar en producción es ejecutar la sección 3 contra LIVE y cerrar las
casillas de BD-2/BD-3 en la sección 4.
