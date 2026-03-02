import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)

    const cursorX = useSpring(0, { damping: 20, stiffness: 200, mass: 0.5 })
    const cursorY = useSpring(0, { damping: 20, stiffness: 200, mass: 0.5 })

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY })
            cursorX.set(e.clientX)
            cursorY.set(e.clientY)
            document.documentElement.style.setProperty('--x', `${e.clientX}px`)
            document.documentElement.style.setProperty('--y', `${e.clientY}px`)
        }

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (target.closest('button, a, .cursor-crosshair')) {
                setIsHovering(true)
            } else {
                setIsHovering(false)
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mouseover', handleMouseOver)
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseover', handleMouseOver)
        }
    }, [cursorX, cursorY])

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border border-emergency rounded-full pointer-events-none z-10000 flex items-center justify-center mix-blend-difference -translate-x-1/2 -translate-y-1/2"
                style={{ x: cursorX, y: cursorY }}
                animate={{
                    scale: isHovering ? 2.5 : 1,
                    borderWidth: isHovering ? '1px' : '2px',
                    borderColor: isHovering ? '#FF0000' : '#00FFFF'
                }}
            >
                <motion.div
                    className="w-1 h-1 bg-emergency rounded-full"
                    animate={{ scale: isHovering ? 0.5 : 1, backgroundColor: isHovering ? '#FF0000' : '#00FFFF' }}
                />

                {/* Crosshair lines on hover */}
                {isHovering && (
                    <>
                        <div className="absolute w-px h-4 bg-blood -top-4" />
                        <div className="absolute w-px h-4 bg-blood -bottom-4" />
                        <div className="absolute h-px w-4 bg-blood -left-4" />
                        <div className="absolute h-px w-4 bg-blood -right-4" />
                    </>
                )}
            </motion.div>

            {/* Trailing dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-blood/30 rounded-full pointer-events-none z-9999"
                animate={{ x: mousePos.x - 4, y: mousePos.y - 4 }}
                transition={{ type: 'spring', damping: 25, stiffness: 150, mass: 0.8 }}
            />
        </>
    )
}
