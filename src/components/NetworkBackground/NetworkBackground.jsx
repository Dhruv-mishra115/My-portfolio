import { useEffect, useRef } from "react"
import "./NetworkBackground.css"

const palettes = {
  dark: {
    line: [206, 178, 135],
    accentLine: [151, 91, 81],
    node: [229, 194, 143],
    accentNode: [197, 116, 100],
    lineOpacity: 0.32,
    accentLineOpacity: 0.38,
    nodeOpacity: 0.76,
    accentNodeOpacity: 0.86,
    glowOpacity: 0.23,
    movingLightOpacity: 0.28,
  },
  light: {
    line: [83, 106, 134],
    accentLine: [125, 139, 155],
    node: [91, 119, 151],
    accentNode: [190, 155, 103],
    lineOpacity: 0.34,
    accentLineOpacity: 0.4,
    nodeOpacity: 0.78,
    accentNodeOpacity: 0.88,
    glowOpacity: 0.23,
    movingLightOpacity: 0.3,
  },
}

function NetworkBackground({ theme = "dark" }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d", { alpha: true })
    if (!canvas || !context) return undefined

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const palette = palettes[theme] ?? palettes.dark
    let nodes = []
    let width = 0
    let height = 0
    let pixelRatio = 1
    let connectionRadius = 150
    let animationFrame = 0
    let lastFrame = 0
    let elapsed = 0

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      connectionRadius = width < 640 ? 112 : Math.min(178, Math.max(132, width * 0.115))

      const count = Math.min(62, Math.max(24, Math.round((width * height) / 28000)))
      nodes = Array.from({ length: count }, (_, index) => {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.035 + Math.random() * 0.075
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 0.8 + Math.random() * 0.9,
          phase: index * 1.37 + Math.random() * 1.5,
        }
      })
      drawFrame(0, false)
    }

    const drawFrame = (timestamp, animate) => {
      const delta = lastFrame ? Math.min(timestamp - lastFrame, 34) : 0
      lastFrame = timestamp || lastFrame
      if (animate) elapsed += delta

      context.clearRect(0, 0, width, height)
      if (animate) {
        const step = delta / 16.67
        for (const node of nodes) {
          node.x += node.vx * step
          node.y += node.vy * step
          if (node.x < -8 || node.x > width + 8) node.vx *= -1
          if (node.y < -8 || node.y > height + 8) node.vy *= -1
          node.x = Math.max(-8, Math.min(width + 8, node.x))
          node.y = Math.max(-8, Math.min(height + 8, node.y))
        }
      }

      let linkIndex = 0
      for (let firstIndex = 0; firstIndex < nodes.length; firstIndex += 1) {
        const first = nodes[firstIndex]
        for (let secondIndex = firstIndex + 1; secondIndex < nodes.length; secondIndex += 1) {
          const second = nodes[secondIndex]
          const dx = second.x - first.x
          const dy = second.y - first.y
          const distance = Math.hypot(dx, dy)
          if (distance >= connectionRadius) continue

          const proximity = 1 - distance / connectionRadius
          const isAccent = linkIndex % 19 === 0
          const color = isAccent ? palette.accentLine : palette.line
          const alpha = (isAccent ? palette.accentLineOpacity : palette.lineOpacity) * proximity
          context.beginPath()
          context.moveTo(first.x, first.y)
          context.lineTo(second.x, second.y)
          context.strokeStyle = `rgba(${color.join(",")},${alpha})`
          context.lineWidth = isAccent ? 0.8 : 0.55
          context.stroke()

          if (animate && linkIndex % 31 === 0) {
            const progress = (elapsed * 0.000035 + first.phase * 0.09) % 1
            const lightX = first.x + dx * progress
            const lightY = first.y + dy * progress
            context.beginPath()
            context.arc(lightX, lightY, 1.05, 0, Math.PI * 2)
            context.fillStyle = `rgba(${palette.node.join(",")},${palette.movingLightOpacity * proximity})`
            context.fill()
          }
          linkIndex += 1
        }
      }

      for (const [index, node] of nodes.entries()) {
        const pulse = animate ? 0.9 + Math.sin(elapsed * 0.00032 + node.phase) * 0.1 : 0.94
        const isAccent = index % 9 === 0
        const color = isAccent ? palette.accentNode : palette.node
        const radius = node.radius * pulse

        if (index % 5 === 0) {
          const glow = context.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 7)
          glow.addColorStop(0, `rgba(${color.join(",")},${palette.glowOpacity})`)
          glow.addColorStop(1, `rgba(${color.join(",")},0)`)
          context.beginPath()
          context.arc(node.x, node.y, radius * 7, 0, Math.PI * 2)
          context.fillStyle = glow
          context.fill()
        }

        context.beginPath()
        context.arc(node.x, node.y, radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${color.join(",")},${isAccent ? palette.accentNodeOpacity : palette.nodeOpacity})`
        context.fill()
      }
    }

    const stopAnimation = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      animationFrame = 0
      lastFrame = 0
    }

    const animateFrame = (timestamp) => {
      drawFrame(timestamp, true)
      animationFrame = window.requestAnimationFrame(animateFrame)
    }

    const startAnimation = () => {
      stopAnimation()
      if (document.visibilityState === "hidden") return
      if (motionQuery.matches) {
        drawFrame(0, false)
        return
      }
      animationFrame = window.requestAnimationFrame(animateFrame)
    }

    const handleMotionPreference = () => startAnimation()
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") stopAnimation()
      else startAnimation()
    }

    resizeCanvas()
    startAnimation()
    window.addEventListener("resize", resizeCanvas, { passive: true })
    document.addEventListener("visibilitychange", handleVisibility)
    motionQuery.addEventListener?.("change", handleMotionPreference)

    return () => {
      stopAnimation()
      window.removeEventListener("resize", resizeCanvas)
      document.removeEventListener("visibilitychange", handleVisibility)
      motionQuery.removeEventListener?.("change", handleMotionPreference)
    }
  }, [theme])

  return (
    <div className="network-background" data-theme={theme} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

export default NetworkBackground
