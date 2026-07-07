import { useEffect, useRef } from 'react'
import './MatrixRain.css'

const MatrixRain = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)

        // Matrix characters - simplified
        const chars = '01アイウエオカキクケコ@#$%'
        const charArray = chars.split('')

        const fontSize = 16
        const columns = Math.floor(canvas.width / fontSize)

        const drops = []
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100
        }

        const draw = () => {
            // Slower fade for subtle effect
            ctx.fillStyle = 'rgba(10, 10, 15, 0.08)'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.font = `${fontSize}px 'Share Tech Mono', monospace`

            for (let i = 0; i < drops.length; i++) {
                // Only draw every 3rd column for less density
                if (i % 3 !== 0) continue

                const char = charArray[Math.floor(Math.random() * charArray.length)]
                const y = drops[i] * fontSize

                if (y > 0 && y < canvas.height) {
                    // Subtle green with low opacity
                    ctx.fillStyle = 'rgba(0, 255, 65, 0.15)'
                    ctx.fillText(char, i * fontSize, y)
                }

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.99) {
                    drops[i] = 0
                }
                drops[i] += 0.5 // Slower speed
            }
        }

        const interval = setInterval(draw, 80) // Slower interval

        return () => {
            clearInterval(interval)
            window.removeEventListener('resize', resizeCanvas)
        }
    }, [])

    return <canvas ref={canvasRef} className="matrix-rain" />
}

export default MatrixRain
