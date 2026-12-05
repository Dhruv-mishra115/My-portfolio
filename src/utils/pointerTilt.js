export const subtlePointerTilt = {
  maxTilt: 2.5,
  depth: 2,
  scale: 1.003,
  transition: 115,
}

export function resetPointerTilt(card, transition = 260) {
  if (!card) return
  card.dataset.pointerActive = "false"
  card.style.setProperty("--pointer-tilt-x", "0deg")
  card.style.setProperty("--pointer-tilt-y", "0deg")
  card.style.setProperty("--pointer-depth", "0px")
  card.style.setProperty("--pointer-scale", "1")
  card.style.setProperty("--pointer-glow-opacity", "0")
  card.style.setProperty("--pointer-transition", `${transition}ms`)
}

export function updatePointerTilt(card, clientX, clientY, options = {}) {
  if (!card) return
  const { maxTilt = 4, depth = 4, scale = 1.006, transition = 80 } = options
  const bounds = card.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return

  const x = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height))
  card.dataset.pointerActive = "true"
  card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-tilt-x", `${((0.5 - y) * maxTilt * 2).toFixed(2)}deg`)
  card.style.setProperty("--pointer-tilt-y", `${((x - 0.5) * maxTilt * 2).toFixed(2)}deg`)
  card.style.setProperty("--pointer-depth", `${depth}px`)
  card.style.setProperty("--pointer-scale", String(scale))
  card.style.setProperty("--pointer-glow-opacity", "1")
  card.style.setProperty("--pointer-transition", `${transition}ms`)
}
