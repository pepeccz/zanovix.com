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
- [ ] Crear el producto **Auditoría de adopción N8N** con **3 Prices** (uno por
      tier: Básico, Estándar, Profundo; bruto, IVA incluido) en modo **TEST** —
      bloqueado por BD-N1 (sección 4): Stripe exige un importe para crear cada
      Price, y los tramos de flujos y las cifras de este producto todavía no
      están definidos, ni siquiera como estimación. No crear estos Price IDs,
      ni en TEST ni en LIVE, hasta que el gestor confirme BD-N1.
- [ ] Repetir los tres productos y los 7 Prices en modo **LIVE** (la Auditoría
      de adopción N8N solo una vez BD-N1 esté resuelto).
- [ ] Activar **Configuración → Emails → "Pagos correctos" ("Successful
      payments")** en modo **TEST**.
- [ ] Activar el mismo toggle en modo **LIVE**.
- [ ] Verificar el toggle con una compra de prueba en cada entorno (TEST y LIVE)
      antes de dar por cerrado este punto — design es explícito: sin este toggle
      "buyers get NO receipt email at all".

Los importes de **Auditoría de Visibilidad IA** y **Diagnóstico IA + Roadmap**
dependen de BD-2 (sección 4) — no crear los Price IDs **LIVE** de esos dos
hasta que el gestor confirme los brutos. Los tramos y los importes de la
**Auditoría de adopción N8N** dependen de BD-N1 (sección 4) — un bloqueo
distinto y más restrictivo, porque ahí no hay ni siquiera una cifra
provisional: no crear ningún Price ID de este producto, ni TEST ni LIVE,
hasta que BD-N1 esté resuelto.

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
| `STRIPE_PRICE_AUDN8N_BASICO` | Price ID (bruto) | Auditoría de adopción N8N (`ZNX-AUD-N8N`), tier `basico` |
| `STRIPE_PRICE_AUDN8N_ESTANDAR` | Price ID (bruto) | Auditoría de adopción N8N (`ZNX-AUD-N8N`), tier `estandar` |
| `STRIPE_PRICE_AUDN8N_PROFUNDO` | Price ID (bruto) | Auditoría de adopción N8N (`ZNX-AUD-N8N`), tier `profundo` |

- [ ] Cargar las 5 variables de Auditoría de Visibilidad IA y Diagnóstico en el
      entorno de despliegue de **TEST** con los Price IDs creados en la
      sección 1.
- [ ] Repetir para **LIVE** una vez BD-2 esté confirmado y los Price IDs LIVE
      existan.
- [ ] Cargar las 3 variables `STRIPE_PRICE_AUDN8N_*` (TEST y LIVE) una vez
      BD-N1 esté confirmado y sus Price IDs existan (sección 1). Mientras
      BD-N1 esté abierto, estas variables se quedan sin definir a propósito:
      el catálogo declara `pricingPending: true` para este producto y no
      renderiza ningún formulario de compra, así que no hace falta ninguna
      Price ID todavía (ver sección 3.0).
- No existe `PUBLIC_SITE_URL`: las URLs absolutas de éxito/cancelación usan
  `site` del contexto SSR (`Astro.site`, ya configurado en `astro.config.mjs`)
  — no hace falta ninguna variable adicional para esto.

## 3. Checklist manual de pre-lanzamiento (T5.3)

Fuente: design "Testing Strategy" (tabla "Manual (pre-launch checklist)"), más las
adiciones de T3.7 (noindex/sitemap) y T3.8 (navegación por teclado). Ejecutar
completo contra TEST antes de ir a LIVE, y repetir contra LIVE antes del primer
cobro real.

Para la **Auditoría de adopción N8N**, el checklist se divide en dos grupos:
lo que ya se puede verificar hoy con el precio pendiente (sección 3.0, sin
esperar a BD-N1) y lo que queda bloqueado hasta que BD-N1 se resuelva y
existan los Price IDs (marcado explícitamente como tal dentro de la
sección 3.1).

### 3.0 Auditoría de adopción N8N — estado con precio pendiente (verificable ya)

- [ ] En `/tienda`, la tarjeta de la Auditoría de adopción N8N muestra el
      texto "Precio por número de flujos · pendiente de definición" en vez de
      un precio, y el enlace dice "Ver detalle →" (nunca "Ver y comprar →").
- [ ] En `/tienda/auditoria-adopcion-n8n`, cada uno de los tres tiers
      (Básico, Estándar, Profundo) muestra la nota `role="status"` "Precio
      por número de flujos, pendiente de confirmación; disponible
      próximamente" en el lugar donde iría el formulario de compra.
- [ ] En esa misma página, confirmar que no hay ningún
      `<form action="/api/checkout">`, ningún botón deshabilitado y ningún
      control enfocable sin destino mientras el precio esté pendiente.
- [ ] Verificar el invariante de catálogo (`src/data/tienda.ts`, comprobación
      a nivel de módulo): revisar el log del proceso servidor tras su
      arranque y tras visitar `/tienda` y `/tienda/auditoria-adopcion-n8n`
      por primera vez en ese arranque, y confirmar que no aparece el error
      "Catálogo inconsistente". Esta comprobación corre al primer arranque
      del proceso servidor / primer ejercicio real de la tienda, no en la
      primera petición HTTP en sí — `astro build` y `astro check` no la
      disparan (ver comentario del invariante en `tienda.ts`).
- [ ] [Sugerido] Si se fuerza un POST manipulado a `/api/checkout` para
      `ZNX-AUD-N8N` mientras el precio está pendiente (por ejemplo, un
      redirect con `?error=stripe_unavailable&tier=basico`), la página no
      muestra ningún aviso de error: el parámetro se descarta en silencio,
      porque el bloque que pinta el aviso de error solo existe en el render
      con precio activo. No es un fallo de seguridad (no hay cobro ni éxito
      falso) ni tiene ruta de UI legítima mientras no exista el formulario
      de compra — queda anotado aquí como hueco de UX menor, sin bloquear el
      lanzamiento.

### 3.1 Flujo de compra

- [ ] Compra feliz en modo TEST de la Auditoría de Visibilidad IA — sesión de
      Stripe creada, redirección a `/tienda/gracias?service=ZNX-AUD-IA&tier=unico`.
- [ ] Compra feliz en modo TEST de cada tier del Diagnóstico (`basico`,
      `estandar`, `profundo`) — mismo resultado, `service=ZNX-DIAG&tier=<tier>`.
- [ ] **[Bloqueado por BD-N1]** Compra feliz en modo TEST de cada tier de la
      Auditoría de adopción N8N (`basico`, `estandar`, `profundo`) —
      `service=ZNX-AUD-N8N&tier=<tier>`. No ejecutable hasta que BD-N1
      (sección 4) fije los tramos e importes y existan sus Price IDs
      (secciones 1 y 2); mientras tanto la página no ofrece ningún formulario
      de compra (ver sección 3.0).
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

Los pasos de casilla de consentimiento sin marcar, abandono en Stripe, tier
manipulado/inválido y `service_code` desconocido ya están redactados de forma
genérica (no nombran un servicio concreto): cúbrelos también para la
Auditoría de adopción N8N una vez resuelto BD-N1 y con sus Price IDs
cargados — mismo comportamiento data-driven que los otros dos productos
(`service.detailPath`, design ADR-N2).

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
- [ ] En `/tienda/auditoria-adopcion-n8n` (mientras el precio esté pendiente):
      tabular por la nota de estado de cada tier y por el CTA de contacto
      («Escríbenos y te avisamos cuando esté disponible») — no debe existir
      ningún control de compra que tabular. **[Bloqueado por BD-N1]** repetir el recorrido completo por
      los 3 formularios de tier una vez el precio deje de estar pendiente.

## 4. Bloqueos de negocio abiertos (no bloquean el código, sí el go-live)

Fuente: tasks "Blocking External Dependencies".

| ID | Bloqueo | A qué afecta |
|---|---|---|
| BD-2 | Confirmación del gestor/contable de los importes brutos (Auditoría 471,90 €; Diagnóstico 726 / 1.089 / 1.815 €) | El aviso "pendiente de verificación final con el gestor" ya figura junto al precio en las dos páginas de detalle y en el listado (`/tienda`); BD-2 confirma los importes brutos en sí, lo que permite retirar el aviso y crear los Price IDs **LIVE** (sección 1) para el go-live |
| BD-3 | Revisión por un abogado (no-IA) del contenido de `/condiciones-de-contratacion` | Solo bloquea el go-live; la página ya existe y está publicada en estado de borrador marcado (`.draft-notice`), lista para esa revisión — incluye la nueva entrada de la Auditoría de adopción N8N en la enumeración de la sección 2, con su propia nota de precio pendiente (BD-N1), distinta de este aviso de borrador |
| BD-N1 | Confirmación del gestor de los tramos de flujos y los importes (neto/IVA/bruto por tier) de la Auditoría de adopción N8N — hoy ningún tier declara ninguna cifra | Bloquea la creación de los Price IDs de Stripe (sección 1), la carga de las env vars `STRIPE_PRICE_AUDN8N_*` (sección 2), el checklist de compra por tier (sección 3.1), y la retirada de la nota de precio pendiente en `/tienda`, en `/tienda/auditoria-adopcion-n8n` y en `/condiciones-de-contratacion` |
| BD-N2 | Verificación del `default_code` real en Odoo para `ZNX-AUD-N8N` (hoy es un placeholder en el catálogo) | Bloquea la corrección del código de catálogo antes del go-live; no bloquea el código de las secciones F1-F4, que ya funciona con el placeholder |

- [ ] BD-2 confirmado por el gestor.
- [ ] BD-3 revisado y aprobado por el abogado; retirar el aviso de borrador de
      `/condiciones-de-contratacion` una vez aprobado.
- [ ] BD-N1 confirmado por el gestor (tramos e importes de la Auditoría de
      adopción N8N).
- [ ] BD-N2 confirmado (código real de Odoo para `ZNX-AUD-N8N`).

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
   - **Auditoría de adopción N8N** (cualquier tier) → escribir al comprador
     para coordinar el acceso a su instancia de N8N y arrancar la auditoría:
     inventario y puntuación de cada flujo, copias de seguridad y
     monitorización montadas, y la cuota de mantenimiento ya calculada con
     datos reales — mismo texto que `nextStepsCopy` en `src/data/tienda.ts`
     y que ve el comprador en `/tienda/gracias`.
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
casillas de BD-2/BD-3 en la sección 4. Vender la Auditoría de adopción N8N
además requiere cerrar BD-N1 y BD-N2 y completar, a partir de ahí, las
secciones 1, 2 y 3.1 que quedan marcadas como bloqueadas por BD-N1 en este
documento.
