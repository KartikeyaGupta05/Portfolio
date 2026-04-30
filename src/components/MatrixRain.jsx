import { useEffect, useRef } from 'react'

const CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン<>{}[];=+-*/&|!?@#$%'

export default function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w, h, columns, drops

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      columns = Math.floor(w / 18)
      drops = Array(columns).fill(1).map(() => Math.random() * -100)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 8, 0.06)'
      ctx.fillRect(0, 0, w, h)

      ctx.font = '13px JetBrains Mono, monospace'

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        const x = i * 18
        const y = drops[i] * 18

        const brightness = Math.random()
        if (brightness > 0.95) {
          ctx.fillStyle = 'rgba(0, 212, 255, 0.8)'
        } else if (brightness > 0.8) {
          ctx.fillStyle = 'rgba(0, 212, 255, 0.3)'
        } else {
          ctx.fillStyle = 'rgba(0, 212, 255, 0.08)'
        }

        ctx.fillText(char, x, y)

        if (y > h && Math.random() > 0.985) {
          drops[i] = 0
        }
        drops[i] += 0.5
      }
    }

    const interval = setInterval(draw, 50)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-40"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
