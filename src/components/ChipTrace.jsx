import React, { useEffect, useRef, useState } from 'react'
import './ChipTrace.scss'

const BITS = [
  { value: '1', x: 292, y: 58 },
  { value: '0', x: 318, y: 58 },
  { value: '1', x: 344, y: 58 },
  { value: '0', x: 370, y: 58 },
  { value: '0', x: 308, y: 92 },
  { value: '1', x: 334, y: 92 },
  { value: '0', x: 360, y: 92 },
  { value: '1', x: 292, y: 248 },
  { value: '0', x: 318, y: 248 },
  { value: '1', x: 344, y: 248 },
  { value: '1', x: 308, y: 282 },
  { value: '0', x: 334, y: 282 },
  { value: '1', x: 360, y: 282 },
  { value: '0', x: 78, y: 148 },
  { value: '1', x: 78, y: 178 },
  { value: '0', x: 78, y: 208 },
]

const ChipTrace = () => {
  const rootRef = useRef(null)
  const svgRef = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return undefined

    svg.querySelectorAll('.chipDraw').forEach((shape) => {
      const length = typeof shape.getTotalLength === 'function' ? shape.getTotalLength() : 0
      shape.style.setProperty('--len', `${length}`)
    })

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setActive(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
      },
      { threshold: 0.28 }
    )

    if (rootRef.current) observer.observe(rootRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={`chipTrace${active ? ' isActive' : ''}`}
      aria-hidden="true"
    >
      <svg ref={svgRef} className="chipTraceSvg" viewBox="0 0 420 340">
        <circle className="chipPoint" cx="188" cy="170" r="3.5" />

        <rect className="chipDraw chipBody" x="128" y="110" width="120" height="120" rx="20" />
        <path className="chipDraw chipDie" d="M188 134 L224 170 L188 206 L152 170 Z" />

        <path className="chipDraw chipPin" d="M150 110 V94" />
        <path className="chipDraw chipPin" d="M188 110 V94" />
        <path className="chipDraw chipPin" d="M226 110 V94" />
        <path className="chipDraw chipPin" d="M150 230 V246" />
        <path className="chipDraw chipPin" d="M188 230 V246" />
        <path className="chipDraw chipPin" d="M226 230 V246" />
        <path className="chipDraw chipPin" d="M128 142 H112" />
        <path className="chipDraw chipPin" d="M128 170 H112" />
        <path className="chipDraw chipPin" d="M128 198 H112" />
        <path className="chipDraw chipPin" d="M248 142 H264" />
        <path className="chipDraw chipPin" d="M248 170 H264" />
        <path className="chipDraw chipPin" d="M248 198 H264" />

        <path className="chipDraw chipLead" d="M150 94 V70 H118 L96 48" />
        <path className="chipDraw chipLead" d="M188 94 V62 H214 L236 40" />
        <path className="chipDraw chipLead" d="M226 94 V74 H268 L292 50" />
        <path className="chipDraw chipLead" d="M150 246 V270 H118 L96 292" />
        <path className="chipDraw chipLead" d="M188 246 V278 H214 L236 300" />
        <path className="chipDraw chipLead" d="M226 246 V266 H268 L292 290" />
        <path className="chipDraw chipLead" d="M112 142 H86 L68 124" />
        <path className="chipDraw chipLead" d="M112 170 H64" />
        <path className="chipDraw chipLead" d="M112 198 H86 L68 216" />
        <path className="chipDraw chipLead" d="M264 142 H292 L314 120" />
        <path className="chipDraw chipLead" d="M264 170 H338" />
        <path className="chipDraw chipLead" d="M264 198 H292 L314 220" />

        {BITS.map((bit) => (
          <text
            key={`${bit.value}-${bit.x}-${bit.y}`}
            className="chipBit"
            x={bit.x}
            y={bit.y}
          >
            {bit.value}
          </text>
        ))}
      </svg>
    </div>
  )
}

export { ChipTrace }
