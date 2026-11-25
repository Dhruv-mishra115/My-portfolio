import { useEffect, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import "./GlobalCursor.css"

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  "[role='button']",
  "[role='link']",
  "[tabindex]:not([tabindex='-1'])",
  "input:not(:disabled)",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "summary",
  "label",
].join(",")

function GlobalCursor() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { stiffness: 520, damping: 42, mass: 0.18 })
  const y = useSpring(pointerY, { stiffness: 520, damping: 42, mass: 0.18 })
  const [visible, setVisible] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined

    let pressTimer

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      setVisible(true)
    }

    const onPointerOver = (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
      const target = event.target instanceof Element ? event.target : event.target?.parentElement
      setInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)))
    }

    const onPointerOut = (event) => {
      if (event.relatedTarget == null) {
        setVisible(false)
        setInteractive(false)
      }
    }

    const onPointerDown = (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
      setPressed(true)
      window.clearTimeout(pressTimer)
      pressTimer = window.setTimeout(() => setPressed(false), 170)
    }

    const onWindowBlur = () => {
      setVisible(false)
      setInteractive(false)
    }

    const onWindowFocus = () => setVisible(false)

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerover", onPointerOver, { passive: true })
    window.addEventListener("pointerout", onPointerOut, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("blur", onWindowBlur)
    window.addEventListener("focus", onWindowFocus)

    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerover", onPointerOver)
      window.removeEventListener("pointerout", onPointerOut)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("blur", onWindowBlur)
      window.removeEventListener("focus", onWindowFocus)
      window.clearTimeout(pressTimer)
    }
  }, [pointerX, pointerY, reduceMotion])

  if (reduceMotion) return null

  return (
    <motion.div
      className={`global-cursor${visible ? " is-visible" : ""}${interactive ? " is-interactive" : ""}${pressed ? " is-pressed" : ""}`}
      aria-hidden="true"
      style={{ x, y }}
    />
  )
}

export default GlobalCursor
