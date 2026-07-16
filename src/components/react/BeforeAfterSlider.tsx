/**
 * BeforeAfterSlider.tsx — comparador antes/después (isla React)
 *
 * Compara dos capturas (web antigua vs. web actual) con un divisor vertical
 * arrastrable. Dos mecanismos de control sobre el mismo estado (`percent`,
 * 0-100, cuánto se revela de "antes" desde la izquierda):
 *
 *   1. Arrastre por Pointer Events sobre toda la imagen (ratón/táctil/lápiz
 *      unificados): pointerdown en el escenario calcula el porcentaje según
 *      la posición X y activa el arrastre; pointermove actualiza en vivo;
 *      pointerup/cancel lo cierra. Usa setPointerCapture para seguir
 *      recibiendo eventos aunque el puntero salga del elemento.
 *   2. <input type="range"> real como vía accesible: operable por teclado
 *      (flechas, Home/End), anunciado por lectores de pantalla via
 *      aria-label descriptivo. No está oculto: se ve como un control real
 *      bajo la imagen, con el mismo acento visual (hairline + teal).
 *
 * SSR-friendly: el estado inicial es 50 tanto en servidor como en cliente
 * (sin mismatch de hidratación). Sin JS, el marcado ya muestra la
 * comparación partida al 50%, solo no es interactiva (degradación honesta).
 *
 * Las imágenes llegan como props ya optimizadas (src/width/height) desde el
 * .mdx que monta este componente con `client:visible`.
 */

import { useCallback, useId, useRef, useState } from 'react'

interface BeforeAfterSliderProps {
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
  width: number
  height: number
  beforeLabel?: string
  afterLabel?: string
  /** Etiqueta accesible del control de rango (contexto de qué se compara). */
  rangeLabel?: string
}

export default function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  width,
  height,
  beforeLabel = 'Antes',
  afterLabel = 'Ahora',
  rangeLabel = 'Comparar la web antes y después: desliza para revelar cada versión',
}: BeforeAfterSliderProps) {
  const [percent, setPercent] = useState(50)
  const stageRef = useRef<HTMLDivElement>(null)
  const rangeId = useId()

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (rect.width === 0) return
    const raw = ((clientX - rect.left) / rect.width) * 100
    setPercent(Math.min(100, Math.max(0, raw)))
  }, [])

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    // Solo el botón principal / primer punto de contacto.
    if (e.button !== undefined && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    updateFromClientX(e.clientX)
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <div className="bas">
      <div
        ref={stageRef}
        className="bas__stage"
        style={{ aspectRatio: `${width} / ${height}` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <img
          className="bas__img"
          src={after}
          alt={afterAlt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
        <div className="bas__clip" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
          <img
            className="bas__img"
            src={before}
            alt={beforeAlt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="bas__label bas__label--before" aria-hidden="true">
          {beforeLabel}
        </span>
        <span className="bas__label bas__label--after" aria-hidden="true">
          {afterLabel}
        </span>

        <div className="bas__divider" style={{ left: `${percent}%` }} aria-hidden="true">
          <span className="bas__handle">
            <span className="bas__handle-arrows">↔</span>
          </span>
        </div>
      </div>

      <div className="bas__control">
        <label className="sr-only" htmlFor={rangeId}>
          {rangeLabel}
        </label>
        <input
          id={rangeId}
          className="bas__range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(percent)}
          onChange={(e) => setPercent(Number(e.target.value))}
        />
      </div>
    </div>
  )
}
