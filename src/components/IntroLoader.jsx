import React, { useEffect, useRef, useState } from 'react'
import './IntroLoader.scss'

const DRAW_MS = 1750
const HOLD_MS = 720
const EXIT_MS = 780
const REDUCED_MS = 280

const IntroLoader = ({ onComplete }) => {
  const svgRef = useRef(null)
  const skipRef = useRef(() => {})
  const [phase, setPhase] = useState('draw')

  useEffect(() => {
    document.getElementById('introBoot')?.remove()
    document.body.classList.add('isIntroLoading')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const svg = svgRef.current
    let exiting = false

    if (svg) {
      svg.querySelectorAll('.introDraw').forEach((shape, index) => {
        const length = typeof shape.getTotalLength === 'function' ? shape.getTotalLength() : 0
        shape.style.strokeDasharray = `${length}`
        shape.style.strokeDashoffset = `${length}`
        shape.style.animationDelay = `${0.12 + index * 0.28}s`
      })
    }

    const timers = []
    const finish = () => {
      document.body.classList.remove('isIntroLoading')
      onComplete()
    }

    const startExit = () => {
      if (exiting) return
      exiting = true
      setPhase('exit')
      timers.push(window.setTimeout(finish, reduceMotion ? REDUCED_MS : EXIT_MS))
    }

    skipRef.current = startExit

    if (reduceMotion) {
      setPhase('hold')
      timers.push(window.setTimeout(startExit, REDUCED_MS))
    } else {
      timers.push(window.setTimeout(() => setPhase('hold'), DRAW_MS))
      timers.push(window.setTimeout(startExit, DRAW_MS + HOLD_MS))
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        startExit()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      window.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('isIntroLoading')
    }
  }, [onComplete])

  return (
    <div
      className={`introLoader is-${phase}`}
      role="presentation"
      onClick={() => skipRef.current()}
    >
      <div className="introGlow" aria-hidden="true"></div>

      <div className="introStage">
        <span className="introRule introRuleLeft" aria-hidden="true"></span>
        <svg
          ref={svgRef}
          className="introLogo"
          viewBox="0 0 24 24"
          role="img"
          aria-label="JR monogram"
        >
          <path
            className="introDraw"
            strokeWidth="0.34"
            d="M5.31 7.15H8.26V12.33Q8.26 13.96 7.97 14.81Q7.68 15.66 6.81 16.26Q5.93 16.85 4.57 16.85Q3.13 16.85 2.33 16.46Q1.54 16.07 1.11 15.32Q0.68 14.57 0.60 13.46L3.41 13.08Q3.42 13.71 3.52 14.01Q3.63 14.32 3.87 14.51Q4.04 14.63 4.36 14.63Q4.85 14.63 5.08 14.26Q5.31 13.90 5.31 13.03Z"
          />
          <path
            className="introDraw"
            strokeWidth="0.34"
            d="M9.87 16.68V7.15H14.78Q16.14 7.15 16.86 7.39Q17.58 7.62 18.02 8.25Q18.47 8.89 18.47 9.80Q18.47 10.59 18.13 11.17Q17.79 11.74 17.20 12.10Q16.82 12.32 16.17 12.47Q16.69 12.65 16.93 12.83Q17.10 12.94 17.40 13.33Q17.71 13.71 17.82 13.92L19.24 16.68H15.91L14.34 13.77Q14.04 13.20 13.81 13.03Q13.49 12.81 13.09 12.81H12.83V16.68ZM12.83 11.01H14.07Q14.27 11.01 14.85 10.88Q15.14 10.82 15.33 10.58Q15.51 10.34 15.51 10.03Q15.51 9.57 15.22 9.32Q14.93 9.08 14.12 9.08H12.83Z"
          />
          <circle className="introDraw" cx="21.77" cy="15.05" r="1.63" strokeWidth="0.34" />
        </svg>
        <span className="introRule introRuleRight" aria-hidden="true"></span>
      </div>
    </div>
  )
}

export { IntroLoader }
