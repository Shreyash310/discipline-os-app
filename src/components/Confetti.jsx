import { useEffect, useRef } from 'react'

const COLORS = ['#7c3aed', '#06d6a0', '#3b82f6', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6']

function randomBetween(min, max) {
    return Math.random() * (max - min) + min
}

export default function Confetti({ active, duration = 3000 }) {
    const canvasRef = useRef(null)
    const animRef = useRef(null)

    useEffect(() => {
        if (!active) return

        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        const particles = []
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: randomBetween(0, canvas.width),
                y: randomBetween(-canvas.height, 0),
                w: randomBetween(6, 12),
                h: randomBetween(4, 8),
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                rotation: randomBetween(0, Math.PI * 2),
                rotSpeed: randomBetween(-0.05, 0.05),
                vx: randomBetween(-2, 2),
                vy: randomBetween(2, 7),
                opacity: 1
            })
        }

        let startTime = Date.now()

        function animate() {
            const elapsed = Date.now() - startTime
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            particles.forEach(p => {
                p.x += p.vx
                p.y += p.vy
                p.vy += 0.05
                p.rotation += p.rotSpeed

                if (elapsed > duration * 0.6) {
                    p.opacity = Math.max(0, 1 - (elapsed - duration * 0.6) / (duration * 0.4))
                }

                ctx.save()
                ctx.translate(p.x, p.y)
                ctx.rotate(p.rotation)
                ctx.globalAlpha = p.opacity
                ctx.fillStyle = p.color
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
                ctx.restore()
            })

            if (elapsed < duration) {
                animRef.current = requestAnimationFrame(animate)
            }
        }

        animate()

        return () => {
            if (animRef.current) cancelAnimationFrame(animRef.current)
        }
    }, [active, duration])

    if (!active) return null

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                pointerEvents: 'none'
            }}
        />
    )
}
