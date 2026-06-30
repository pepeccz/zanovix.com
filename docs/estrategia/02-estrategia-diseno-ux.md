# Estrategia de diseño y UX — zanovix.com

> Documento canónico de diseño. De aquí deriva cada rediseño de página. Si una
> decisión visual o de UX no se puede justificar contra este documento, no se
> implementa.
>
> Estado: **CANON DE TRABAJO** (2026-06-30). Operacionaliza, no reemplaza, a
> PRODUCT.md, DESIGN.md y docs/estrategia/01-estrategia-mensaje.md.
>
> Idioma de todo el copy del sitio: **castellano peninsular, trato de "tú", sin
> voseo, sin guiones largos.**

---

## 1. Propósito y cómo se usa

Este documento es el **puente entre la estrategia y la pantalla**. Dice cómo se ve y
cómo se comporta cada página para que el sitio cumpla el mensaje firmado y la marca.

Su lugar en la cadena de fuentes de verdad:

| Documento | Responde | Qué fija |
|-----------|----------|----------|
| `PRODUCT.md` | ¿Para quién y por qué? | Comprador dual, propósito, personalidad, anti referencias, 5 principios |
| `DESIGN.md` | ¿Con qué piezas? | Paleta, tipografía, plano absoluto, hairlines, motion, componentes |
| `docs/estrategia/01-estrategia-mensaje.md` | ¿Qué decimos? | Posicionamiento Puente, 3 dolores, mensaje central, voz |
| **Este documento** | ¿Cómo se enseña y se navega? | Tesis visual, embudo, 6 movimientos, artefactos de prueba, anatomía por página, QA |

**Cómo se usa:** antes de rediseñar una página, lee la sección 6 (anatomía de su
tipo), elige los artefactos de prueba de la sección 5, respeta los 6 movimientos de
la sección 4 y pasa el checklist de la sección 8 antes de publicar. No improvises
fuera de este canon. Si detectas un caso que el canon no cubre, anótalo en la sección
10 (decisiones pendientes) en vez de inventar una solución de marca sobre la marcha.

**Qué NO hace este documento:** no cambia la voz (la fija el doc de mensaje), no
inventa colores ni tipos nuevos (los fija DESIGN.md) y no redefine el comprador (lo
fija PRODUCT.md). Solo decide cómo se ordena, se enseña y se navega.

---

## 2. La tesis: enseñar el trabajo, no contarlo

La web no se siente vacía por falta de decoración. Se siente vacía porque **argumenta
con texto en vez de enseñar el trabajo.** Cada sección afirma una capacidad ("medimos
tu visibilidad", "automatizamos lo repetitivo") sin mostrar nunca a qué se parece el
resultado. El visitante lee promesas, no ve pruebas.

La solución no es añadir adorno. Es **mostrar el output del propio producto.** Es la
única vía que no rompe la marca:

- No necesita fotos de stock (prohibidas).
- No necesita métricas falsas ni números prestados (prohibidos: el caso 80.000€, el
  +31,8% de impresiones).
- No necesita el lenguaje gritón de SaaS (gradientes, hero métrica, cards idénticas).

Y además ejecuta el **Principio nº1 de PRODUCT.md, "el medio es el mensaje", hoy
incumplido.** Hoy el sitio dice que practica lo que predica, pero entierra la única
prueba que tiene: el Companion. La tesis lo invierte.

**El Companion deja de ser feature enterrada y pasa a ser héroe prueba.** El asistente
que infiere en vivo (sector, dolor, urgencia) es el testimonio más fuerte para una
empresa de IA: el comprador *experimenta* el producto mientras decide. Eso no se cuenta
en un párrafo. Se pone delante y se deja usar.

Regla que gobierna todo lo demás:

> Si una sección hace una afirmación sobre lo que sabemos hacer, esa sección debe
> **enseñar un artefacto** que lo demuestre (un output real, un fragmento de UI, un
> diagrama honesto), no solo describirlo. Texto que afirma sin enseñar es deuda.

---

## 3. Canon de copy y embudo

Consolida la auditoría del sitio en reglas accionables. Cuatro bloques: posicionamiento
(abajo), naming, embudo y voz.

**Posicionamiento (DECIDIDO, 2026-06-30): visibilidad en IA es la punta de lanza, no el
best-seller.** Zanovix está empezando y testeando; no hay servicio estrella probado, y
eso no es un problema. La web NO se presenta como generalista ("hacemos de todo" es
posicionamiento de commodity, olvidable): lidera con una sola punta de lanza,
**Visibilidad en IA**, como gancho y puerta de entrada. Es océano azul en el nicho pyme
español, y el diagnóstico funciona como demo del problema ("¿te encuentra ChatGPT?").
Los otros tres servicios (web, software a medida, consultoría TIC) viven como
profundidad detrás, con el mismo peso de seriedad, nunca escondidos: entras por una
puerta, la relación se expande. Matiz honesto: el GEO/AEO se calienta rápido a nivel
global aunque siga vacío en el nicho local; la ventana de primero en llegar es real pero
finita, lo que refuerza liderar con ello ya. Punta de lanza (apuesta de posicionamiento)
no es lo mismo que servicio estrella (best-seller probado): lo primero se elige, lo
segundo se gana con track record.

### 3.1 Naming canónico de servicios

**Regla: un solo nombre por servicio, idéntico en hub, `<title>`, eyebrow, H1 de
contexto y JSON-LD.** Hoy el servicio de visibilidad (la punta de lanza, ver arriba)
tiene **tres nombres en producción**, lo que rompe el reconocimiento del visitante que
salta del hub al detalle.

| Sitio | Nombre hoy |
|-------|-----------|
| Hub `/servicios` (H2) | "Visibilidad en IA" |
| Detalle `<title>` | "Tu negocio en la IA · Zanovix" |
| Detalle eyebrow | "Tu negocio en la IA" |
| JSON-LD `name` | "Análisis de visibilidad en IA" |
| JSON-LD `serviceType` | "Auditoría de visibilidad en asistentes de IA (GEO)" |

**Recomendación: "Visibilidad en IA" como nombre único.** Es el que ya usa el hub y el
que PRODUCT.md nombra como "línea de servicio propia y punta de lanza". "Tu negocio en
la IA" funciona bien como *lede* o subtítulo emocional, no como nombre del servicio.

> ✅ DECISIÓN TOMADA (2026-06-30): "Visibilidad en IA" es el nombre canónico único, y
> visibilidad es la punta de lanza del sitio (ver el bloque de posicionamiento arriba y
> la sección 10, decisión 1).

Tabla de naming a aplicar una vez confirmado el nombre:

| Servicio | Nombre canónico (propuesto) | Ruta |
|----------|------------------------------|------|
| Punta de lanza | Visibilidad en IA | `/servicios/visibilidad-en-ia` |
| Web | Diseño y desarrollo web | `/servicios/diseno-desarrollo-web` |
| Software | Software a medida | `/servicios/software-a-medida` |
| Criterio | Consultoría TIC | `/servicios/consultoria-tic` |

Corolarios:
- El JSON-LD `name` usa el nombre canónico exacto, con acentos correctos
  ("Consultoría TIC", no "Consultoria TIC").
- Nada de nombres retirados en inglés en copy visible: fuera "AI Readiness" y
  "AI-First". El producto se llama "Diagnóstico", no "Auditoría AI Readiness".

### 3.2 Modelo de embudo (DECIDIDO)

**El diagnóstico es la puerta universal.** Toda intervención (web, software, criterio,
visibilidad) entra por el diagnóstico. Esto ya lo afirma la home tres veces y el hub
en su intro. No se discute.

**El diagnóstico es específico por servicio.** No es el mismo diagnóstico para todos:
la mirada de Visibilidad en IA, la de automatización y la de software a medida parten
de preguntas distintas. La puerta es única; lo que hay detrás se adapta al dolor.

**Patrón de CTA único en todo el sitio para entrar al gate:**

| Atributo | Valor canónico |
|----------|----------------|
| Etiqueta | "Reservar diagnóstico" |
| `href` (fallback sin JS) | `/diagnostico` |
| Atributos | `data-open-contact data-contact-origin="reservar-diagnostico"` |
| Comportamiento con JS | Abre ContactDialog en modo diagnóstico |
| Fallback de texto | "Si lo prefieres, escríbenos directo a info@zanovix.com" |

**La página de Visibilidad rompía hoy este patrón.** Su CTA iba a `href="/contacto"`
con la etiqueta "Solicita tu análisis de visibilidad en IA" y `origin` propio
("visibilidad-en-ia-cta"). Resultado: el único servicio que esquivaba el marco
"el diagnóstico es la puerta de todo". Debe alinearse al patrón único.

Excepción legítima documentada: el botón de `/casos` y el de detalle de caso pueden
mantener etiqueta de cierre propia ("Contar mi caso"), pero su `href` de fallback debe
ser coherente (hoy `/casos` apunta a `/diagnostico` mientras el botón equivalente en
`/diagnostico` apunta a `/contacto`; unificar el destino sin JS).

### 3.3 Reglas de voz a corregir (de la auditoría)

| Regla | Dónde falla hoy | Corrección |
|-------|-----------------|-----------|
| Fuera "consultora" | `/sobre` ("consultora cara y lenta"), `/manifiesto` ("Las consultoras grandes") | Reescribir sin el término; describir al competidor sin nombrarlo así |
| "tú", no "vosotros" | CTA de `/diagnostico` ("trabajáis", "os", "quitaros") | "trabajas", "te", "quitarte" |
| Sin primera persona del singular | `/visibilidad-en-ia` ("Estoy cerrando", "construyo", "cuando los tenga") | Primera persona del plural de marca ("estamos", "construimos") |
| Acentos correctos | LeadForm y mensajes de error ("quien", "telefono", "habiles", "escribenos", "Como", "mas"), link de MethodDiagram ("metodo") | Acentuar todo: "quién", "teléfono", "hábiles", "escríbenos", "Cómo", "más", "método" |
| Nada de naming retirado en inglés | ReadinessCheck ("Autodiagnóstico de AI Readiness"), SERVICE_META ("Ver auditoría AI Readiness"), manifiesto ("AI-First, pero útil") | Sustituir por "Diagnóstico" / "IA aplicada, pero útil" |
| Unificar nombres de principios | `/manifiesto` vs `/metodologia` usan etiquetas distintas para la misma idea | Elegir un set canónico de principios y usarlo en ambas páginas |

Además, dos arreglos de embudo de la auditoría de conversión:
- **SERVICE_META.auditoria** apunta a `/servicios/auditoria-ai-readiness`, que hace 301
  a `/diagnostico`: callejón sin salida. Apuntar directo a `/diagnostico`.
- **`/manifiesto` no tiene CTA**: página de alta intención sin salida al embudo. Añadir
  un cierre suave hacia el diagnóstico.

---

## 4. Los 6 movimientos de diseño

Seis reglas accionables. Cada una cita qué reglas de DESIGN.md respeta. Son el
vocabulario con el que se construye cada página.

### Movimiento 1: El output ES la imagen

**Regla:** cuando una sección afirma una capacidad, su elemento visual es el **resultado
real del producto**, no una ilustración ni una metáfora. El output a tamaño grande,
sobre superficie, sin marco de dispositivo, es la prueba.

**Cómo se hace:**
- Toma un output real del producto (la inferencia del Companion, un fragmento de
  informe de visibilidad, un mapa de proceso antes/después) y preséntalo a escala
  (Pattern "Output as Image" / "Composition + Scale": Vercel, Linear, Stripe).
- Datos en JetBrains Mono (es dato técnico real, no eyebrow disfrazado). Acento teal
  solo en la celda o nodo "tocado por IA".
- Si el dato es de ejemplo, etiquétalo como ejemplo. Nunca inventes cifras que parezcan
  de cliente.

**Ejemplos reales de referencia:** vercel.com (gráfica recortada como hero),
linear.app (issue card real), stripe.com/payments (widget de dashboard como
ilustración).

**Respeta de DESIGN.md:** Regla del Plano Absoluto (sin sombras), Regla del Mono
Funcional (mono solo en dato real), Regla del Acento con Intención (teal puntual),
prohibición de stock y números no atribuibles.

### Movimiento 2: El Companion como prueba primaria

**Regla:** la prueba interactiva en vivo sube de feature enterrada a **héroe prueba**.
Tiene sección propia cuyo único trabajo es "pruébalo". Un titular, una línea de
contexto, el widget. Sin párrafo previo que explique lo que hace: se escribe, se ve, se
entiende.

> ⚠️ Realidad de implementación (verificado en código, jun 2026): NO existe un
> `Companion.tsx`. El "Companion hero" se retiró; hoy la prueba en vivo de la home es la
> radiografía GEO (`src/components/react/GeoSimulator.tsx`) y el asistente vive como
> `src/components/react/Assistant.tsx`, con la inferencia en `src/lib/companion/`.
> DESIGN.md sigue describiendo un `Companion.tsx` con variantes hero/dock: está
> desactualizado. Donde este canon dice "Companion", léelo como **la familia de prueba
> interactiva viva** (GeoSimulator / Assistant). Reconciliar nombres es la decisión
> pendiente nº8.

**Cómo se hace:**
- Presentación en dos paneles (Pattern "Input → Output"): izquierda lo que el visitante
  escribe, derecha la inferencia estructurada (sector, dolor, candidatos de
  automatización) sobre `forest`.
- Afordancia de interacción con hairline teal, no con glow ni anillos animados.
- Si la inferencia tarda más de 300ms, skeleton sobrio (shimmer de opacidad), nunca
  spinner.
- Resultado editable: confirma agencia del usuario ("ajústalo si no es exacto").

**Ejemplos reales de referencia:** vercel.com/product-tour (UI real embebida),
cal.com/features/embed (widget vivo), raycast.com (la propia velocidad es la prueba).

**Respeta de DESIGN.md:** el Companion como eje del sistema (componente documentado),
superficies `forest`/`forest-deep` para prueba drenched, motion calmado, reduced-motion
salta al estado final, degradación sin JS (mailto disponible).

### Movimiento 3: Ritmo por alternancia de superficies, ancho y densidad

**Regla:** la estructura se crea **alternando**, no decorando. Tres ejes de alternancia,
sin un solo separador grueso ni una sola sombra:

1. **Superficie:** `paper` (explicación) → `surface` (acción/CTA) → `forest` (prueba y
   contexto drenched). Secciones contiguas nunca comparten el mismo token.
2. **Ancho:** `narrow` (720px, texto y pullquotes) ↔ `wide` (1180px, layouts y
   diagramas) ↔ banda a sangre (CTA forest). El cambio de ancho resetea el ojo.
3. **Densidad:** bloque denso (índice hairline, spec sheet, lista de pasos) seguido de
   bloque escaso (un titular grande, dos frases, un CTA). El contraste hace que lo denso
   pese y lo escaso respire.

**El problema de hoy es densidad uniforme:** todas las secciones son igual de escasas,
así que el sitio parece vacío. Insertar 2 o 3 bloques densos por página arregla el
ritmo sin añadir ruido.

**Ejemplos reales de referencia:** linear.app y vercel.com (alternancia de superficie y
ancho), raycast.com (hero escaso → showcase denso → claim escaso).

**Respeta de DESIGN.md:** componente Container (narrow/wide), Section (escala de
padding), uso de paper/surface/forest como profundidad por contraste, Plano Absoluto.

### Movimiento 4: Índice con hairlines más inserts de spec

**Regla:** las colecciones (servicios, principios, qué incluye, qué miramos) se listan
como **filas separadas por hairline de 1px en dos columnas asimétricas**, nunca como
card grid idéntico. Y los huecos se rellenan con **inserts de spec** (contenido técnico
estructurado), no con relleno decorativo.

**Cómo se hace:**
- Fila índice: columna izquierda estrecha (número en mono o etiqueta corta en League
  Spartan) + columna derecha ancha (nombre + una línea). Altura variable según
  contenido, para evitar el "slop" de tarjetas iguales.
- Insert de spec: tabla plana tipo contrato (`Entregables / Plazo / Modalidad /
  Revisiones`) con labels en mono a la izquierda y valores en Hanken a la derecha,
  hairlines entre filas. Rellena con substancia honesta, no con padding.
- Bloque asimétrico de anclaje: izquierda estrecha solo con la etiqueta de sección,
  derecha con el contenido. La columna izquierda casi vacía lee como confianza
  estructural, no como vacío.

**Ejemplos reales de referencia:** resend.com (listas hairline puras), planetscale.com
(specs y diagramas en texto), linear.app (zona de contexto estrecha + UI ancha).

**Respeta de DESIGN.md:** "Listado con hairline" como patrón de sección preferido,
Regla de la Hairline (1px), Regla de los Tres Roles (League Spartan + Hanken + mono),
Plano Absoluto.

### Movimiento 5: Diagrama de línea fina como ilustración honesta

**Regla:** donde haría falta una ilustración, se dibuja un **diagrama de línea fina** que
es a la vez contenido técnico verdadero y arte editorial. Sustituye párrafos de
"cómo funciona" por un flujo que se lee en 4 segundos y se siente como un spec, no como
un pitch.

**Cómo se hace:**
- Strokes de 1 a 1,5px, mismo peso en todo el diagrama, dos colores: trazo claro sobre
  `forest` (o `ink` sobre claro) + teal solo en el nodo "activo" o "tocado por IA".
- Labels de nodo en JetBrains Mono. Sin rellenos de gradiente, sin sombras en los
  nodos, sin tercer color.
- Muestra secuencia de pasos, nunca duración falsa ("Semana 1: 30%"). El orden es la
  prueba, no el cronograma inventado.
- Ya hay componentes vivos de este tipo (`MethodDiagram`, `DecisionPath`,
  `BeforeAfterFlow`, `RecommendMechanism`): son la familia, mantener su gramática.

**Ejemplos reales de referencia:** linear.app (grafismo de circuitería en SVG fino),
ibm.com/design/language (isométrico de un solo acento), stripe.com/docs (flujos
técnicos como ancla visual).

**Respeta de DESIGN.md:** Regla del Mono Funcional, Regla del Acento con Intención,
Plano Absoluto, motion calmado, prohibición de números no atribuibles.

### Movimiento 6: Interacción contenida bajo presupuesto de motion

**Regla:** la interacción añade ritmo y señales de calidad, **nunca espectáculo**. Toda
animación cabe en el presupuesto de la sección 7. Lo que no cabe, no se anima.

**Cómo se hace:**
- Divulgación progresiva en hover: lo secundario aparece al pasar (opacidad 0→1,
  nudge de 4 a 8px, 150ms ease-out), accesible también con `:focus-within`. Nunca flip
  3D ni explosión de card.
- Reveals de entrada sobrios: opacidad + 12 a 20px de translate, una vez al entrar,
  jamás ligados a la velocidad de scroll ni palabra a palabra.
- Foco visible teal (`:focus-visible`) como señal de calidad de ingeniería, coste cero.
- Opcional, señal para público técnico: afordancia ⌘K discreta (badge en mono al hover),
  no botón flotante.

**Ejemplos reales de referencia:** linear.app (hover revela acciones de fila),
vercel.com (focus ring limpio), stripe.com (sticky scroll sin secuestrar el scroll).

**Respeta de DESIGN.md:** sección Motion (Lenis + Reveal, curva expo-out, 180 a 600ms),
reduced-motion salta al estado final, prohibición de scroll secuestrado, pins de 200vh
y reveals palabra a palabra.

---

## 5. Catálogo de artefactos de prueba visual

Cada artefacto es una forma de "enseñar el trabajo". Elige el que encaje con lo que la
sección afirma. Todos cumplen marca: plano, hairline, mono para dato, un solo teal por
viewport, sin marco de dispositivo, sin sombra.

| Artefacto | Qué es | Cuándo usarlo | Forma compatible con la marca |
|-----------|--------|---------------|-------------------------------|
| **Output as image** | El resultado real del producto a escala (inferencia, scorecard, tabla) | La sección afirma "esto es lo que te llevas" | Sobre `forest`, dato en mono, teal solo en celda tocada por IA, a sangre o casi |
| **Product UI hero** | Fragmento real de UI del producto (panel del Companion) a tamaño real | Hero o sección "pruébalo": el medio es el mensaje | Sin chrome ni bezel, separado por hairline o cambio de superficie |
| **Annotated UI fragment** | Output real con líneas de llamada finas que nombran cada campo | Explicar qué significa cada parte del output sin párrafo | Líneas `ink-mute` de 1px, labels en mono, sin cabezas de flecha ni cajas |
| **Line diagram** | Diagrama de línea fina de un flujo o mecanismo | Sustituir un párrafo de "cómo funciona" | 1 a 1,5px, dos colores, teal en nodo activo, labels en mono |
| **Before / after** | El mismo proceso en dos estados, manual vs asistido | Argumentar el hueco operativo (dónde entra la IA) | "Antes" en `ink-mute`, pasos automatizados marcados en teal, sin cifras de ahorro |
| **Spec insert** | Tabla plana tipo contrato (entregables, plazo, modalidad) | Rellenar con substancia donde sobraría padding | Labels mono izquierda, valores Hanken derecha, hairlines entre filas |
| **Work artifact fragment** | Fragmento real y anonimizado de un entregable (mapa de proceso, paso de framework) | Prueba sin caso publicado: enseña el pensamiento | Real o anonimizado, nunca fabricado; etiquetado como ejemplo si lo es |

Regla de selección rápida: si la afirmación es **"así funciona"** usa line diagram; si
es **"esto te llevas"** usa output as image o spec insert; si es **"pruébalo"** usa el
product UI hero del Companion; si es **"aquí entra la IA"** usa before/after; si es
**"de verdad hacemos este trabajo"** usa work artifact fragment.

---

## 6. Anatomía de página por tipo

Orden de secciones recomendado por tipo de página y qué artefacto usa cada sección.
Base: la **cascada de confianza B2B** (posición → dolor → posicionamiento → índice de
oferta → proceso → prueba → specs → credibilidad → CTA único). El "medio que falta" hoy
es casi siempre el bloque central: las páginas saltan del titular al CTA sin substancia
estructural ni prueba enseñada en medio.

### 6.1 Home

| # | Sección | Trabajo | Artefacto |
|---|---------|---------|-----------|
| 1 | Hero | Mensaje central + descriptor "IA aplicada" | Escena GEO o entrada al Companion (product UI hero) |
| 2 | Companion | **Pruébalo** (héroe prueba) | Product UI hero + input→output |
| 3 | El dolor | Nombrar la invisibilidad en búsqueda IA | Before/after o line diagram del mecanismo |
| 4 | Qué hacemos | Real, sostenible, eficaz; las 4 líneas | Índice hairline (no cards) |
| 5 | Cómo trabajamos | El método repetible como prueba del rigor | Line diagram (`MethodDiagram`) |
| 6 | Acompañamiento | La relación sin candado | Bloque escaso, sin artefacto |
| 7 | Cierre | Entrada al diagnóstico | CTA único sobre `surface` o `forest` |

**Medio que falta hoy:** el Companion no es héroe (movimiento 2 sin aplicar), y hay
**dos secciones casi duplicadas de método** ("Cómo trabajamos contigo" y "Cómo
trabajamos, en cuatro pasos"). Fundir o diferenciar con claridad: una es el embudo
(orden), otra es el proceso de producción.

### 6.2 Página de servicio

| # | Sección | Trabajo | Artefacto |
|---|---------|---------|-----------|
| 1 | Breadcrumb + "empieza por diagnóstico" | Situar en el embudo | Texto, link al gate |
| 2 | Hero | Dolor del comprador en su idioma | Type as image o escena |
| 3 | Prueba interactiva | **Pruébalo gratis** (si el servicio tiene demo) | Product UI hero (Companion / simulador) |
| 4 | Qué es y para quién | Posicionamiento + comprador | Bloque asimétrico de anclaje |
| 5 | Cómo funciona | El mecanismo, sin humo | Line diagram (`RecommendMechanism`, `BeforeAfterFlow`, `DecisionPath`) |
| 6 | Pausa de marca (forest) | La postura honesta | Bloque escaso drenched |
| 7 | Qué incluye | Substancia sin letra pequeña | Índice hairline + spec insert |
| 8 | CTA | Entrada al diagnóstico | **CTA único** (sección 3.2) |

**Medio que falta hoy:** Visibilidad rompe el patrón de CTA y mete precio; los demás
servicios saltan de "qué es" a "qué incluye" sin enseñar output. Añadir spec insert en
"qué incluye".

### 6.3 Diagnóstico

| # | Sección | Trabajo | Artefacto |
|---|---------|---------|-----------|
| 1 | Header | El diagnóstico como puerta de todo | Type as image |
| 2 | La puerta de entrada | El embudo de 4 fases | Line diagram (`FlowSteps`) |
| 3 | Tres compromisos | Mitigar el riesgo (puede decir que no, se acredita, sin candado) | Índice hairline |
| 4 | Qué miramos | Las dimensiones del diagnóstico | Índice hairline (`DimensionGrid`) |
| 5 | CTA primario | Reservar | **CTA único** |
| 6 | ReadinessCheck | Orientación gratis, claramente distinta del diagnóstico | Widget interactivo, etiquetado "gratis · 1 minuto" |

**Medio que falta hoy:** voz (vosotros en el CTA, "AI Readiness" en el widget). El
diagnóstico específico por servicio (sección 3.2) puede vivir aquí como tracks o como
rutas: decisión pendiente (sección 10).

### 6.4 Casos

| # | Sección | Trabajo | Artefacto |
|---|---------|---------|-----------|
| 1 | Estado honesto | "Aún no llenamos esto de cifras, y por qué" | Type as image |
| 2 | Cómo trabajamos un caso | El método como prueba mientras no hay caso | Line diagram (forest) |
| 3 | Qué publicaremos | Las métricas honestas (Share of Recommendation, citas, horas) | Índice hairline + spec insert |
| 4 | Hueco reservado | Honestidad del estado vacío | Bloque escaso |
| 5 | Cierre | Ser de los primeros | **CTA único** |
| (futuro) | Caso real | Trabajo, qué cambió, persona con nombre | Work artifact fragment + before/after |

**Medio que falta hoy:** cuando exista caso, el detalle debe enseñar artefacto real
(work artifact fragment), no solo prosa. Hoy el estado honesto está bien resuelto.

### 6.5 Páginas de marca (sobre, manifiesto, metodología)

| # | Sección | Trabajo | Artefacto |
|---|---------|---------|-----------|
| 1 | Lead | Por qué existe / quiénes somos / cómo trabajamos | Type as image, sin foto de stock |
| 2 | Cuerpo | Afinidad y confianza | Prosa en `narrow`, pullquote en teal |
| 3 | Pausa honesta (forest) | Dónde estamos hoy, sin esconderlo | Bloque escaso drenched |
| 4 (opcional) | Personas | "Hay personas detrás" | Foto de proceso real con luz cálida (si existe), nunca stock |
| 5 | Cierre | Salida suave al diagnóstico | **CTA único** |

**Medio que falta hoy:** `/manifiesto` no tiene CTA (callejón de conversión); `/sobre`
y `/manifiesto` usan "consultora" (vetado); principios con nombres distintos entre
`/manifiesto` y `/metodologia` (unificar el set canónico).

---

## 7. Presupuesto de motion

Coherente con la sección Motion de DESIGN.md (Lenis + Reveal, curva expo-out
`cubic-bezier(0.16, 1, 0.3, 1)`, 180 a 600ms). Toda animación cita esta tabla.

| Tipo | Duración | Easing | Distancia |
|------|----------|--------|-----------|
| Hover (color, opacidad) | 100 a 150ms | ease-out | nudge 4 a 8px |
| Reveal de entrada en scroll | 250 a 350ms | ease-out | 12 a 20px Y |
| Apertura de panel / modal | 200 a 300ms | ease-out | — |
| Cierre de panel / modal | 150 a 200ms | ease-in | — |
| Transición de sección | 300 a 500ms | ease-in-out | — |
| Stagger entre items de lista | 30 a 50ms por item | ease-out | — |
| **Techo absoluto** | **600ms** | — | — |

**Qué se anima:** entradas de sección (una vez), hover de filas y links, apertura del
ContactDialog, swap del panel sticky en storytelling, skeleton del Companion si la
inferencia supera 300ms.

**Qué NO se anima:** el texto mientras se lee (nunca palabra a palabra), el reflow de
layout (no animar width/height; usar opacidad o max-height), el color del fondo de
página, bucles en el hero mientras el visitante lee, contadores de cifras.

**Prohibido (derogado de la v1):** scroll secuestrado, pins de 200vh, reveals palabra a
palabra, máscaras de scroll-jacking, parallax, flip 3D de cards, glow de neón.

**reduced-motion:** cada elemento animado salta al **estado final** al instante, sin
alternativa animada. `data-motion='reduced'` en `<html>`, no se inicializa Lenis ni
GSAP. La animación nunca es requisito de comprensión: el contenido se lee entero sin
motion.

---

## 8. Checklist de QA visual

Gate de cumplimiento de marca. Se pasa antes de publicar **cualquier** página. Si un
ítem falla, no se publica.

**Plano y superficie**
- [ ] Cero `box-shadow` como elevación (excepción: ninguna).
- [ ] Separadores siempre hairline de 1px (`rule` / `rule-strong` / `rule-invert`).
      Sin bordes >1px decorativos (excepción: subrayado teal del mailto, 2px).
- [ ] Profundidad por contraste de superficie (`paper` / `surface` / `forest`), no por
      sombra.
- [ ] Fondo base `paper` (oklch 0.976 0.005 165). Nunca `#FFFFFF` ni el crema `#F4F1EA`.

**Color y acento**
- [ ] Un solo teal por viewport. Nada de teal como fondo de sección ni en más de un
      elemento a la vez.
- [ ] teal NO en texto de cuerpo (2.55:1). Texto en `ink` / `ink-soft` /
      `ink-mute-strong`; acento de texto que necesite AA en `teal-deep`.
- [ ] Contraste AA medido: cuerpo ≥4.5:1, texto grande ≥3:1. Tintas `ink-*` en banda
      85 a 88% sobre `paper`.

**Tipografía**
- [ ] Tres roles: League Spartan (titulares, nav, etiquetas) + Hanken Grotesk (cuerpo)
      + JetBrains Mono (dato técnico real). Sin cuarta familia.
- [ ] League Spartan no aparece en cuerpo de lectura larga.
- [ ] Mono solo en dato técnico real, nunca como eyebrow disfrazado encima de cada
      sección.

**Prueba e imagen**
- [ ] Cada afirmación de capacidad enseña un artefacto (sección 5), no solo la describe.
- [ ] Sin fotos de stock. Sin marcos de dispositivo (bezel de móvil o laptop).
- [ ] Sin números no atribuibles (caso 80.000€, +31,8% impresiones). Cifras de ejemplo
      etiquetadas como ejemplo.

**Voz**
- [ ] Castellano peninsular, "tú", sin voseo. Sin guiones largos (—).
- [ ] Sin términos vetados: transformación digital, disruptivo, 10x, agencia,
      consultora. Sin naming retirado en inglés (AI Readiness, AI-First).
- [ ] Acentos correctos en copy, formularios y mensajes de error.
- [ ] Fórmula "No vendemos X, devolvemos Y" usada como máximo una vez por página, nunca
      como muletilla.

**Embudo**
- [ ] CTA único: "Reservar diagnóstico" → `/diagnostico` con `data-open-contact` y
      `origin="reservar-diagnostico"` (salvo excepción documentada de casos).
- [ ] Naming del servicio idéntico en hub, `<title>`, eyebrow, H1 y JSON-LD.
- [ ] La página tiene salida al embudo (sin callejones de conversión).

**Motion y accesibilidad**
- [ ] Toda animación dentro del presupuesto (sección 7), techo 600ms.
- [ ] `prefers-reduced-motion` salta al estado final en cada elemento animado.
- [ ] Navegación por teclado completa y foco visible teal (`:focus-visible`).
- [ ] Sin JS, el contenido y el contacto (mailto) siguen disponibles.

---

## 9. Qué NO hacer

Refuerza los Don'ts de DESIGN.md y las anti referencias de PRODUCT.md.

**De estructura y superficie**
- No repetir card grids idénticos (igual altura, igual radio): la marca lo llama "slop".
  Usa índice hairline.
- No usar `box-shadow` ni bordes gruesos decorativos para destacar. Destaca por
  jerarquía o contraste de superficie.
- No centrar un screenshot pequeño en una sección grande con padding igual ("miniatura
  en una caja"). O va a escala y sangra, o no va.

**De imagen y color**
- No fotos de stock. Ni equipos sonrientes en oficina luminosa, ni miradas a cámara
  posadas.
- No gradientes mesh de 3+ colores (morado/rosa/teal): es el SaaS genérico vetado.
- No glassmorphism ni glow de neón: es el hype tech/crypto vetado.
- No segundo color de acento. Un solo teal.

**De motion**
- No scroll secuestrado, pins de 200vh, reveals palabra a palabra, parallax ni máscaras
  de scroll-jacking.
- No contadores de cifras animados (vanity metrics), no bucles en el hero, no
  transiciones que retrasen la navegación.
- No reintroducir la flor flotante ni los capítulos editoriales de la v1.

**De voz y prueba**
- No "agencia" ni "consultora", ni siquiera para describir al competidor.
- No números no atribuibles ni cifras prestadas mezcladas con trabajo de otro.
- No prometer "posición nº1 en ChatGPT": no existe. No vender certezas falsas sobre
  modelos probabilísticos.
- No afirmar capacidades sin enseñar el artefacto que las prueba.

---

## 10. Decisiones pendientes

Lo que el dueño debe confirmar antes de implementar. Hasta entonces, el canon recomienda
pero no cierra.

1. **Nombre único y punta de lanza.** ✅ RESUELTA (2026-06-30): visibilidad en IA es la
   **punta de lanza** del sitio, no un best-seller probado (ver el bloque de
   posicionamiento en la sección 3). Nombre canónico único: **"Visibilidad en IA"**, con
   "Tu negocio en la IA" como subtítulo emocional. Queda solo la ejecución: alinear hub,
   `<title>`, eyebrow, H1 y JSON-LD a ese nombre, y ordenar el hub de servicios con
   visibilidad como puerta y los otros tres como profundidad.

2. **Política de precio.** ✅ RESUELTA (2026-06-30): se retira el precio público de
   Visibilidad (fuera "a partir de 750 €" y fuera la urgencia "cuando los tenga, sube").
   Todo pasa por el diagnóstico, sin precio público en ninguna página. Coherente con la
   punta de lanza (un gancho de océano azul no lleva etiqueta de precio con urgencia) y
   con la voz anti hype.

3. **Forma del diagnóstico específico por servicio.** ✅ RESUELTA (2026-06-30, decisión
   de canon, vetable): una sola página `/diagnostico` que adapta el flujo por track
   según `data-contact-origin`, NO rutas separadas. Razón: el diagnóstico es un gate de
   conversión post-clic, no superficie SEO (esa son las páginas `/servicios/*`). Rutas
   separadas añadirían mantenimiento y riesgo de contenido fino sin ganancia real. La
   diferencia por servicio vive en las preguntas y el flujo, no en la URL. Encaja con la
   fase de "empezando": lean.

4. **Destino del CTA sin JS, unificado.** ✅ RESUELTA (2026-06-30, decisión de canon,
   vetable): destino único del fallback sin JS = `/diagnostico` en todo el sitio
   (incluido `/casos` y el detalle de caso). Se deriva de la decisión 3: con un solo
   `/diagnostico`, el fallback es uno solo.

5. **Set canónico de principios.** ✅ RESUELTA (2026-06-30): manda PRODUCT.md. Se unifica
   a un solo set usando la nomenclatura de PRODUCT.md (por ejemplo "Honestidad sobre
   humo", que ya está escrito allí) y se aplica idéntico en `/manifiesto` y
   `/metodologia`. El mapeo exacto etiqueta por etiqueta se cierra al tocar esas dos
   páginas; el criterio ya está fijado.

6. **Identidad de GitHub.** ✅ RESUELTA (2026-06-30): se ajusta el texto/aria-label para
   no implicar una organización que aún no existe (el enlace seguirá apuntando al perfil
   personal `github.com/pepeccz` mientras no haya org). Crear org de Zanovix queda como
   opción futura, no bloqueante.

7. **Foto de personas en páginas de marca.** ✅ RESUELTA (2026-06-30): por ahora, páginas
   de marca SIN foto (nunca stock, eso es ley). Una sesión real propia con luz cálida
   queda como opción futura si se busca la calidez de "hay personas detrás"; no bloquea
   el rediseño.

8. **Reconciliar el "Companion" entre DESIGN.md y el código.** ✅ RESUELTA (2026-06-30,
   técnica): el héroe prueba se nombra por su función (la radiografía GEO en vivo, hoy
   `GeoSimulator.tsx`) y al implementar se actualiza DESIGN.md para que deje de describir
   el `Companion.tsx` retirado. No bloquea. Contexto:
   DESIGN.md describe un `Companion.tsx` (variantes hero/dock) como eje del sistema, pero en el repo no existe:
   el "Companion hero" se retiró y la prueba viva hoy es `GeoSimulator.tsx` más
   `Assistant.tsx` (inferencia en `src/lib/companion/`). Decidir el nombre canónico del
   héroe prueba y actualizar DESIGN.md para que deje de describir un componente retirado.
   Afecta a cómo se nombra el "héroe prueba" en todo este canon (movimiento 2, catálogo,
   anatomía de home y servicio).
