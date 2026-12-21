import React, { useEffect, useMemo, useRef } from 'react'
import './SkillCube.scss'

const SKILLS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'GraphQL',
  'CSS',
  'HTML',
  'Vue.js',
  'Node.js',
  'Jest',
  'Playwright',
  'Storybook',
  'Figma',
  'GitHub',
  'CI/CD',
  'MFE',
  'SDUI',
  'BFF',
  'PHP',
  'MySQL',
  'Cursor',
  'AODA',
  'Datadog',
  'SCSS',
  'Jenkins',
  'A/B Tests',
  'Jira',
]

const GRID = 3
const AUTO_ROTATE_Y = 0.12
const DRAG_SENSITIVITY = 0.38
const INERTIA_DECAY = 0.94
const MIN_INERTIA = 0.02
const TOUCH_DRAG_THRESHOLD = 10

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const smoothstep = (value) => value * value * (3 - 2 * value)

const getScrollProgress = () => {
  const range = Math.max(window.innerHeight * 0.95, 1)
  return clamp(window.scrollY / range, 0, 1)
}

const toRadians = (degrees) => (degrees * Math.PI) / 180

const buildLattice = (spacing) => {
  const offset = ((GRID - 1) / 2) * spacing
  const nodes = []

  for (let z = 0; z < GRID; z += 1) {
    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        const index = z * GRID * GRID + y * GRID + x
        nodes.push({
          label: SKILLS[index],
          x: x * spacing - offset,
          y: y * spacing - offset,
          z: z * spacing - offset,
        })
      }
    }
  }

  return nodes
}

const projectDepth = (point, rotateX, rotateY) => {
  const rx = toRadians(rotateX)
  const ry = toRadians(rotateY)
  const cosX = Math.cos(rx)
  const sinX = Math.sin(rx)
  const cosY = Math.cos(ry)
  const sinY = Math.sin(ry)

  const x1 = point.x * cosY + point.z * sinY
  const z1 = -point.x * sinY + point.z * cosY
  const z2 = point.y * sinX + z1 * cosX

  return { x: x1, z: z2 }
}

const SkillCube = () => {
  const stageRef = useRef(null)
  const cubeRef = useRef(null)
  const nodeRefs = useRef([])
  const nodes = useMemo(() => buildLattice(96), [])

  useEffect(() => {
    const stage = stageRef.current
    const cube = cubeRef.current
    if (!stage || !cube) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rotation = { x: -18, y: 32 }
    const velocity = { x: 0, y: reduceMotion ? 0 : AUTO_ROTATE_Y }
    const pointer = {
      dragging: false,
      pending: false,
      isTouch: false,
      lastX: 0,
      lastY: 0,
      startX: 0,
      startY: 0,
    }
    let frameId = 0
    let spacing = 96

    const applyLayout = () => {
      const width = stage.clientWidth
      spacing = clamp(width / 3.8, 78, 132)
      const nextNodes = buildLattice(spacing)

      nextNodes.forEach((node, index) => {
        const element = nodeRefs.current[index]
        if (!element) return
        element.dataset.x = String(node.x)
        element.dataset.y = String(node.y)
        element.dataset.z = String(node.z)
      })
    }

    const render = () => {
      const progress = reduceMotion ? 0 : smoothstep(getScrollProgress())
      const explode = 1 + progress * 2.5
      const cubeScale = 1 + progress * 0.28
      const isMobile = window.innerWidth < 980
      const offsetX = isMobile ? 0 : window.innerWidth * 0.16 * (1 - progress)
      const offsetY = isMobile ? window.innerHeight * 0.18 * (1 - progress) : 0
      const fontBoost = isMobile ? 22 : 46
      const opacityFade = isMobile ? 0.78 : 0.62
      const spinX = rotation.x * (1 - progress * 0.72)
      const spinY = rotation.y
      const theme = getComputedStyle(document.documentElement)
      const chipRgb = theme.getPropertyValue('--chip-rgb').trim()
      const borderRgb = theme.getPropertyValue('--chip-border-rgb').trim()
      const glowRgb = theme.getPropertyValue('--glow-rgb').trim()

      stage.classList.toggle('isExploded', progress > 0.08)
      cube.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) rotateX(${spinX}deg) rotateY(${spinY}deg) scale(${cubeScale})`

      const depths = nodes.map((_, index) => {
        const element = nodeRefs.current[index]
        const point = {
          x: Number(element?.dataset.x || 0) * explode,
          y: Number(element?.dataset.y || 0) * explode,
          z: Number(element?.dataset.z || 0) * explode,
        }
        return projectDepth(point, spinX, spinY).z
      })

      const minZ = Math.min(...depths)
      const maxZ = Math.max(...depths)
      const range = Math.max(maxZ - minZ, 1)

      nodes.forEach((_, index) => {
        const element = nodeRefs.current[index]
        if (!element) return

        const x = Number(element.dataset.x || 0) * explode
        const y = Number(element.dataset.y || 0) * explode
        const z = Number(element.dataset.z || 0) * explode
        const depth = (depths[index] - minZ) / range
        const scale = 0.82 + depth * 0.28
        const inner = element.firstElementChild

        element.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-spinY}deg) rotateX(${-spinX}deg) scale(${scale})`
        element.style.opacity = String((0.42 + depth * 0.58) * (1 - progress * opacityFade))
        element.style.zIndex = String(Math.round(depth * 100))

        if (inner) {
          inner.style.fontSize = `${12 + progress * fontBoost}px`
          inner.style.padding = `${6 * (1 - progress)}px ${10 * (1 - progress)}px`
          inner.style.background = `rgba(16, 10, 8, ${0.55 * (1 - progress)})`
          inner.style.borderColor = `rgba(${borderRgb}, ${0.28 * (1 - progress)})`
          inner.style.color = `rgba(${chipRgb}, ${0.95 - progress * 0.74})`
          inner.style.boxShadow = progress > 0.35 ? 'none' : `0 0 18px rgba(${glowRgb}, 0.16)`
        }
      })
    }

    const tick = () => {
      const progress = reduceMotion ? 0 : getScrollProgress()

      if (!pointer.dragging) {
        rotation.y += velocity.y * (1 - progress)
        rotation.x = clamp(rotation.x + velocity.x, -72, 72)
        velocity.x *= INERTIA_DECAY
        velocity.y *= INERTIA_DECAY

        if (Math.abs(velocity.x) < MIN_INERTIA) {
          velocity.x = 0
          rotation.x += (-18 - rotation.x) * 0.025
        }
        if (!reduceMotion && Math.abs(velocity.y) < AUTO_ROTATE_Y) {
          velocity.y = AUTO_ROTATE_Y
        } else if (reduceMotion && Math.abs(velocity.y) < MIN_INERTIA) {
          velocity.y = 0
        }
      }

      render()
      frameId = window.requestAnimationFrame(tick)
    }

    const beginDrag = (event) => {
      pointer.dragging = true
      pointer.pending = false
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
      stage.classList.add('isDragging')
      try {
        stage.setPointerCapture(event.pointerId)
      } catch (error) {
        // Pointer capture can fail for some synthetic or interrupted events.
      }
    }

    const onPointerDown = (event) => {
      if (getScrollProgress() > 0.08) return
      pointer.isTouch = event.pointerType !== 'mouse'
      pointer.startX = event.clientX
      pointer.startY = event.clientY
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
      velocity.x = 0
      velocity.y = 0

      if (pointer.isTouch) {
        pointer.pending = true
        pointer.dragging = false
        return
      }

      beginDrag(event)
    }

    const onPointerMove = (event) => {
      if (pointer.pending) {
        const dx = event.clientX - pointer.startX
        const dy = event.clientY - pointer.startY
        const absX = Math.abs(dx)
        const absY = Math.abs(dy)

        if (absY > absX && absY > TOUCH_DRAG_THRESHOLD) {
          pointer.pending = false
          return
        }

        if (absX < TOUCH_DRAG_THRESHOLD || absX <= absY) return
        beginDrag(event)
      }

      if (!pointer.dragging) return

      const dx = event.clientX - pointer.lastX
      const dy = event.clientY - pointer.lastY
      rotation.y += dx * DRAG_SENSITIVITY
      rotation.x = clamp(rotation.x - dy * DRAG_SENSITIVITY, -72, 72)
      velocity.y = dx * DRAG_SENSITIVITY
      velocity.x = -dy * DRAG_SENSITIVITY
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
    }

    const stopDragging = (event) => {
      pointer.pending = false
      if (!pointer.dragging) return
      pointer.dragging = false
      stage.classList.remove('isDragging')
      if (stage.hasPointerCapture?.(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId)
      }
    }

    const onKeyDown = (event) => {
      const step = 8
      if (event.key === 'ArrowLeft') rotation.y -= step
      else if (event.key === 'ArrowRight') rotation.y += step
      else if (event.key === 'ArrowUp') rotation.x = clamp(rotation.x - step, -72, 72)
      else if (event.key === 'ArrowDown') rotation.x = clamp(rotation.x + step, -72, 72)
      else return

      event.preventDefault()
      velocity.x = 0
      velocity.y = 0
    }

    applyLayout()
    render()
    frameId = window.requestAnimationFrame(tick)

    const resizeObserver = new ResizeObserver(() => {
      applyLayout()
    })
    resizeObserver.observe(stage)

    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', stopDragging)
    stage.addEventListener('pointercancel', stopDragging)
    stage.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerup', stopDragging)
      stage.removeEventListener('pointercancel', stopDragging)
      stage.removeEventListener('keydown', onKeyDown)
    }
  }, [nodes])

  return (
    <div
      ref={stageRef}
      className="skillCubeStage"
      tabIndex={0}
      role="group"
      aria-label="Interactive 3D cube of skills. Drag or use arrow keys to rotate."
    >
      <div ref={cubeRef} className="skillCube">
        {nodes.map((node, index) => (
          <span
            key={node.label}
            ref={(element) => {
              nodeRefs.current[index] = element
            }}
            className="skillNode"
            data-x={node.x}
            data-y={node.y}
            data-z={node.z}
          >
            <span className="skillNodeInner" style={{ animationDelay: `${(index % 9) * 0.18}s` }}>
              {node.label}
            </span>
          </span>
        ))}
      </div>

      <ul className="skillCubeSrOnly">
        {SKILLS.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

export { SkillCube }
