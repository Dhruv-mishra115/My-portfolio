import { useEffect, useRef } from "react"
import "./NetworkBackground.css"

const pulseCount = 5

const randomPulse = (nodes, adjacency, source = null) => {
  const start = source ?? Math.floor(Math.random() * nodes.length)
  const neighbors = adjacency[start] ?? []
  if (!neighbors.length) return null
  const target = neighbors[Math.floor(Math.random() * neighbors.length)]
  return {
    from: start,
    to: target,
    progress: -Math.random() * 1.2,
    speed: 0.0028 + Math.random() * 0.0018,
  }
}

const palettes = {
  dark: {
    line: [215, 190, 151],
    accentLine: [160, 101, 90],
    node: [238, 207, 157],
    accentNode: [205, 124, 108],
    lineOpacity: 0.34,
    accentLineOpacity: 0.4,
    nodeOpacity: 0.8,
    accentNodeOpacity: 0.9,
    glowOpacity: 0.27,
    movingLightOpacity: 0.3,
  },
  light: {
    line: [73, 99, 129],
    accentLine: [112, 130, 151],
    node: [82, 111, 149],
    accentNode: [198, 160, 103],
    lineOpacity: 0.38,
    accentLineOpacity: 0.44,
    nodeOpacity: 0.84,
    accentNodeOpacity: 0.92,
    glowOpacity: 0.32,
    movingLightOpacity: 0.34,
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
    let pulses = []

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      connectionRadius = width < 640 ? 112 : Math.min(178, Math.max(132, width * 0.115))

      const count = Math.min(84, Math.max(30, Math.round((width * height) / 22000)))
      const columns = Math.max(1, Math.ceil(Math.sqrt(count * (width / Math.max(height, 1)))))
      const rows = Math.ceil(count / columns)
      const cellWidth = width / columns
      const cellHeight = height / rows
      nodes = Array.from({ length: count }, (_, index) => {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.035 + Math.random() * 0.075
        const column = index % columns
        const row = Math.floor(index / columns)
        return {
          x: (column + 0.2 + Math.random() * 0.6) * cellWidth,
          y: (row + 0.2 + Math.random() * 0.6) * cellHeight,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 0.95 + Math.random() * 0.55,
          phase: index * 1.37 + Math.random() * 1.5,
        }
      })
      pulses = []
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

      const edges = []
      const adjacency = Array.from({ length: nodes.length }, () => [])
      const parents = nodes.map((_, index) => index)
      const findRoot = (index) => {
        let root = index
        while (parents[root] !== root) root = parents[root]
        while (parents[index] !== index) {
          const next = parents[index]
          parents[index] = root
          index = next
        }
        return root
      }
      const addEdge = (firstIndex, secondIndex, distance) => {
        const edge = { from: firstIndex, to: secondIndex, distance }
        edges.push(edge)
        adjacency[firstIndex].push(secondIndex)
        adjacency[secondIndex].push(firstIndex)
      }

      for (let firstIndex = 0; firstIndex < nodes.length; firstIndex += 1) {
        const first = nodes[firstIndex]
        for (let secondIndex = firstIndex + 1; secondIndex < nodes.length; secondIndex += 1) {
          const second = nodes[secondIndex]
          const dx = second.x - first.x
          const dy = second.y - first.y
          const distance = Math.hypot(dx, dy)
          if (distance < connectionRadius) addEdge(firstIndex, secondIndex, distance)
        }
      }

      // Ensure every node joins the same network with the shortest available bridges.
      for (const edge of edges) {
        const firstRoot = findRoot(edge.from)
        const secondRoot = findRoot(edge.to)
        if (firstRoot !== secondRoot) parents[firstRoot] = secondRoot
      }
      let componentCount = new Set(nodes.map((_, index) => findRoot(index))).size
      while (componentCount > 1) {
        let bridge = null
        for (let firstIndex = 0; firstIndex < nodes.length; firstIndex += 1) {
          for (let secondIndex = firstIndex + 1; secondIndex < nodes.length; secondIndex += 1) {
            if (findRoot(firstIndex) === findRoot(secondIndex)) continue
            const dx = nodes[secondIndex].x - nodes[firstIndex].x
            const dy = nodes[secondIndex].y - nodes[firstIndex].y
            const distance = Math.hypot(dx, dy)
            if (!bridge || distance < bridge.distance) {
              bridge = { from: firstIndex, to: secondIndex, distance }
            }
          }
        }
        if (!bridge) break
        addEdge(bridge.from, bridge.to, bridge.distance)
        parents[findRoot(bridge.from)] = findRoot(bridge.to)
        componentCount -= 1
      }

      for (const [edgeIndex, edge] of edges.entries()) {
        const first = nodes[edge.from]
        const second = nodes[edge.to]
        const proximity = Math.max(0.08, 1 - edge.distance / connectionRadius)
        const isAccent = edgeIndex % 23 === 0
        const color = isAccent ? palette.accentLine : palette.line
        const alpha = (isAccent ? palette.accentLineOpacity : palette.lineOpacity) * proximity
        context.beginPath()
        context.moveTo(first.x, first.y)
        context.lineTo(second.x, second.y)
        context.strokeStyle = `rgba(${color.join(",")},${alpha})`
        context.lineWidth = isAccent ? 0.8 : 0.55
        context.stroke()
      }

      if (!pulses.length && animate) {
        pulses = Array.from({ length: pulseCount }, () => randomPulse(nodes, adjacency)).filter(Boolean)
      }
      if (animate) {
        const step = delta / 16.67
        for (const pulse of pulses) {
          pulse.progress += pulse.speed * step
          if (pulse.progress < 0) continue
          while (pulse.progress >= 1) {
            pulse.progress -= 1
            const previous = pulse.from
            pulse.from = pulse.to
            const nextOptions = adjacency[pulse.from].filter((neighbor) => neighbor !== previous)
            const routeOptions = nextOptions.length ? nextOptions : adjacency[pulse.from]
            if (!routeOptions.length) break
            pulse.to = routeOptions[Math.floor(Math.random() * routeOptions.length)]
          }

          const from = nodes[pulse.from]
          const to = nodes[pulse.to]
          if (!from || !to) continue
          const x = from.x + (to.x - from.x) * pulse.progress
          const y = from.y + (to.y - from.y) * pulse.progress
          const glow = context.createRadialGradient(x, y, 0, x, y, 10)
          glow.addColorStop(0, `rgba(${palette.node.join(",")},${palette.movingLightOpacity})`)
          glow.addColorStop(1, `rgba(${palette.node.join(",")},0)`)
          context.beginPath()
          context.arc(x, y, 10, 0, Math.PI * 2)
          context.fillStyle = glow
          context.fill()
          context.beginPath()
          context.arc(x, y, 1.5, 0, Math.PI * 2)
          context.fillStyle = `rgba(${palette.node.join(",")},${Math.min(0.85, palette.movingLightOpacity + 0.28)})`
          context.fill()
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
