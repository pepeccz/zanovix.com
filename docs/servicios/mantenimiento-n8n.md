# Ficha de servicio: Mantenimiento de automatizaciones N8N

Estado: definición cerrada (2026-07-17). Importes pendientes de confirmación con el
gestor. Cláusulas pendientes de revisión legal antes de incorporarse a contrato.

Código de catálogo: `ZNX-MANT-M` (recurrente). Puerta de entrada: Auditoría de
adopción N8N (pago único, ver §3).

## 1. Qué es y para quién

Mantenimiento mensual de instancias y flujos de N8N: vigilancia continua de
ejecuciones, actualizaciones, copias de seguridad y resolución de incidencias
incluida en la cuota.

Dirigido a pymes que dependen de automatizaciones N8N para operar, tanto si las
construyó Zanovix como si son heredadas (montadas por terceros o internamente).
El problema que resuelve: los flujos fallan en silencio (una API cambia, una
credencial caduca, un webhook deja de responder) y el negocio se entera tarde.

## 2. Qué incluye (núcleo común a todos los tramos)

- Monitorización de ejecuciones con alertas: la incidencia se detecta y diagnostica
  en minutos, de forma continua.
- Actualizaciones de N8N y de nodos (en self-hosted incluye también la instancia:
  servidor, versiones, disco).
- Copias de seguridad de workflows y credenciales, con restauración probada.
- Resolución de incidencias incluida en la cuota, con los tiempos del §5.
- Informe mensual: ejecuciones, fallos, intervenciones realizadas.

Queda fuera SIEMPRE: desarrollo de flujos nuevos y evoluciones que excedan la bolsa
de horas del tramo. Eso es proyecto de desarrollo (`ZNX-DEV`).

## 3. Puerta de entrada: Auditoría de adopción N8N

Ninguna instancia heredada pasa al recurrente sin auditoría previa. La auditoría
(pago único, precio por tramos según número de flujos) entrega:

1. Inventario y puntuación de cada flujo con la rúbrica del §4.
2. Copias de seguridad y monitorización montadas.
3. Arreglo de lo que esté roto en el momento de la adopción.
4. La cuota mensual de mantenimiento ya calculada, con datos.

Si la instancia no es adoptable en su estado actual, la auditoría lo dice y el
camino es reconstruir (`ZNX-DEV`) antes de mantener.

Para instancias construidas por Zanovix la auditoría no aplica: la puntuación se
hace en la entrega del proyecto.

## 4. Modelo de facturación: base por instancia + puntos por flujo

Cuota mensual = base de instancia + (puntos totales x tarifa por punto).

**Base de instancia** (fija, cubre lo que cuesta igual con 3 que con 15 flujos):

| Modalidad | Base mensual |
| --- | --- |
| n8n Cloud | [PENDIENTE GESTOR] |
| Self-hosted (incluye la máquina) | [PENDIENTE GESTOR] |

**Puntos por flujo** según superficie de fallo, no según número de nodos:

| Criterio | Qué mide |
| --- | --- |
| Servicios externos y credenciales | Cada API puede cambiar o caducar sin avisar |
| Nodos de código (JS/Python) | Opacidad: nadie salvo el autor sabe qué hacen |
| Manejo de errores existente | Un flujo sin error-handling exige más vigilancia |
| Criticidad de negocio | Si para la facturación del cliente, la urgencia es otra |
| Volumen de ejecuciones | Más ejecuciones, más superficie de incidencia |

| Clase | Puntos | Perfil orientativo |
| --- | --- | --- |
| Simple | 1 | Pocas integraciones, sin código, fallo tolerable |
| Medio | 3 | Varias integraciones o código, criticidad media |
| Complejo | 8 | Muchas credenciales, código, crítico para operar |

La escala no lineal es deliberada: un flujo complejo genera mucho más del doble de
trabajo que uno medio, y concentrar todo en un mega-flujo no abarata la cuota.

Tarifa por punto: [PENDIENTE GESTOR].

## 5. Tramos

| | Básico | Estándar | Profundo |
| --- | --- | --- | --- |
| Núcleo del §2 | Sí | Sí | Sí |
| Bolsa de horas para cambios pequeños | No | Sí ([PENDIENTE] h/mes) | Sí ([PENDIENTE] h/mes) |
| Resolución de incidencias (horario laborable) | En el día | Primera intervención en 4 h | Primera intervención en 2 h, prioridad |
| Revisión trimestral de arquitectura de flujos | No | No | Sí |

La detección y el diagnóstico son continuos en todos los tramos (minutos); los
tiempos de la tabla se refieren a la intervención de resolución.

## 6. Cláusulas de protección (a redactar en contrato)

1. **Incidencia frente a cambio del cliente.** Es incidencia (incluida en cuota) el
   fallo por causa externa: cambio de API, caducidad de credencial, actualización,
   comportamiento del entorno. No es incidencia el fallo provocado por ediciones del
   cliente sobre los flujos: esa intervención va contra bolsa de horas o presupuesto.
2. **Incidencia crónica.** A la tercera incidencia con la misma causa raíz en el
   mismo flujo, se detiene el parcheo y se presenta propuesta de rediseño
   (`ZNX-DEV`). El mantenimiento no cubre sostener indefinidamente un diseño roto.

## 7. Operación interna (no es promesa comercial)

El triaje de incidencias está asistido por el sistema interno de IA de Zanovix:
lectura de la alerta, revisión de la ejecución, diagnóstico de causa probable y
preparación de contexto. Es lo que permite incluir incidencias en la cuota y la vía
de escalado (cada incidencia resuelta alimenta los runbooks).

En comunicación pública no se promete "soporte 24/7" ni se atribuye la atención a
la IA: los compromisos se firman sobre capacidad real de intervención en horario
laborable.

## 8. Pendientes antes de vender

- [ ] Gestor: base de instancia (Cloud y self-hosted), tarifa por punto, precios de
      la auditoría de adopción por tramos, horas de bolsa por tramo.
- [ ] Legal: redacción contractual de las cláusulas del §6 y condiciones del
      recurrente (permanencia, baja, renuncia a desistimiento si aplica).
- [ ] Presencia en tienda: la auditoría de adopción como producto comprable; el
      mantenimiento como servicio con cuota calculada tras la auditoría (no
      comprable online por diseño).
