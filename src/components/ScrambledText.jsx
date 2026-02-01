import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import './ScrambledText.css'

const ScrambledText = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  className = '',
  style = {},
  children
}) => {
  const rootRef = useRef(null)
  const charsRef = useRef([])

  const textValue = useMemo(() => {
    if (children === null || children === undefined) return ''
    return String(children)
  }, [children])

  const characters = useMemo(() => textValue.split(''), [textValue])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const updateInterval = Math.max(0.02, 0.12 - Math.min(speed, 1) * 0.1)

    const scrambleChar = (charEl, dist) => {
      if (!charEl) return
      const original = charEl.dataset.content ?? ''
      const localDuration = Math.max(0.08, duration * (1 - dist / radius))

      if (charEl.__scrambleTween) {
        charEl.__scrambleTween.kill()
      }

      let lastUpdate = 0
      const state = { progress: 0 }

      charEl.__scrambleTween = gsap.to(state, {
        progress: 1,
        duration: localDuration,
        ease: 'none',
        onUpdate: () => {
          const now = performance.now()
          if (now - lastUpdate < updateInterval * 1000 && state.progress < 0.98) return
          lastUpdate = now

          if (state.progress > 0.9) {
            charEl.textContent = original
            return
          }

          if (scrambleChars.length > 0) {
            const idx = Math.floor(Math.random() * scrambleChars.length)
            charEl.textContent = scrambleChars[idx]
          }
        },
        onComplete: () => {
          charEl.textContent = original
        }
      })
    }

    const handleMove = e => {
      const chars = charsRef.current.filter(Boolean)
      chars.forEach(c => {
        const { left, top, width, height } = c.getBoundingClientRect()
        const dx = e.clientX - (left + width / 2)
        const dy = e.clientY - (top + height / 2)
        const dist = Math.hypot(dx, dy)

        if (dist < radius) {
          scrambleChar(c, dist)
        }
      })
    }

    const resetAll = () => {
      charsRef.current.forEach(c => {
        if (!c) return
        if (c.__scrambleTween) {
          c.__scrambleTween.kill()
          c.__scrambleTween = null
        }
        c.textContent = c.dataset.content ?? ''
      })
    }

    el.addEventListener('pointermove', handleMove)
    el.addEventListener('pointerleave', resetAll)

    return () => {
      el.removeEventListener('pointermove', handleMove)
      el.removeEventListener('pointerleave', resetAll)
      resetAll()
    }
  }, [radius, duration, speed, scrambleChars, textValue])

  return (
    <div ref={rootRef} className={`text-block ${className}`} style={style}>
      <p aria-label={textValue}>
        {characters.map((char, index) => (
          <span
            key={`${char}-${index}`}
            ref={el => {
              charsRef.current[index] = el
            }}
            className="char"
            data-content={char}
            aria-hidden="true"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </p>
    </div>
  )
}

export default ScrambledText
