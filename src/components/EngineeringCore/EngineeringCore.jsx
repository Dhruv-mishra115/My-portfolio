import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { orbitalNodes } from "./orbitalData"
import "./EngineeringCore.css"

function NodeIcon({ name }) {
  return (
    <svg className="node-icon" viewBox="0 0 24 24" aria-hidden="true">
      {name === "code" && <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />}
      {name === "database" && <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>}
      {name === "brain" && <><path d="M12 4a3 3 0 0 0-5.8 1.1A3.5 3.5 0 0 0 5 11a3.5 3.5 0 0 0 2.2 6.1A3 3 0 0 0 12 19Z" /><path d="M12 4a3 3 0 0 1 5.8 1.1A3.5 3.5 0 0 1 19 11a3.5 3.5 0 0 1-2.2 6.1A3 3 0 0 1 12 19M12 4v16M7 10h3m4 3h3" /></>}
      {name === "workflow" && <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><circle cx="18" cy="6" r="3" /><path d="M9 6h6M6 9v5a3 3 0 0 0 3 3h6" /></>}
      {name === "layers" && <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>}
    </svg>
  )
}

function RadialMarks({ count, radius, verticalScale }) {
  return (
    <g transform={`translate(300 290) scale(1 ${verticalScale})`} className="radial-marks">
      {Array.from({ length: count }, (_, index) => {
        const major = index % 6 === 0
        const medium = index % 3 === 0
        const tickLength = major ? 8 : medium ? 5 : 2.5
        return (
          <path
            key={index}
            d={`M 0 ${-radius} v ${tickLength}`}
            transform={`rotate(${(360 / count) * index})`}
            className={major ? "radial-mark major-mark" : "radial-mark"}
          />
        )
      })}
    </g>
  )
}

function EngineeringCore() {
  const [activeNode, setActiveNode] = useState(null)
  const [hoveredNode, setHoveredNode] = useState(null)
  const [focusedNode, setFocusedNode] = useState(null)
  const reduceMotion = useReducedMotion()
  const nodeButtonRefs = useRef({})
  const coreRef = useRef(null)
  const activeModule = orbitalNodes.find((node) => node.id === activeNode)
  const highlightedNode = hoveredNode || focusedNode || activeNode
  const activeIndex = Math.max(0, orbitalNodes.findIndex((node) => node.id === activeNode))
  const arcPositions = [
    { x: 17, y: 62, depth: 1, rotate: -5 },
    { x: 34, y: 27, depth: 0.72, rotate: -4 },
    { x: 57, y: 19, depth: 0.68, rotate: 2 },
    { x: 79, y: 31, depth: 0.76, rotate: 5 },
    { x: 83, y: 59, depth: 0.88, rotate: 4 },
  ]
  const activePosition = activeModule
    ? arcPositions[(orbitalNodes.findIndex((node) => node.id === activeModule.id) - activeIndex + orbitalNodes.length) % orbitalNodes.length]
    : null
  const connectionStart = activePosition
    ? { x: activePosition.x * 6 + 72, y: activePosition.y * 4.3 }
    : null
  const panelConnectionPath = connectionStart
    ? `M ${connectionStart.x} ${connectionStart.y} C ${connectionStart.x + 106} ${connectionStart.y + 114}, 452 ${connectionStart.y + 122}, 640 249`
    : ""

  useEffect(() => {
    if (!activeNode) return undefined
    function handleKeyDown(event) {
      if (event.key === "Escape" && coreRef.current?.contains(event.target)) {
        setActiveNode(null)
        nodeButtonRefs.current[activeNode]?.focus()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeNode])

  function selectRelative(offset) {
    const current = activeNode ? orbitalNodes.findIndex((node) => node.id === activeNode) : 0
    const index = (current + offset + orbitalNodes.length) % orbitalNodes.length
    const nextNode = orbitalNodes[index]
    setActiveNode(nextNode.id)
    nodeButtonRefs.current[nextNode.id]?.focus()
  }

  function handleNodeKeyDown(event, index) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    const offset = event.key === "Home" ? -index : event.key === "End" ? orbitalNodes.length - 1 - index : (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1)
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? orbitalNodes.length - 1 : (index + offset + orbitalNodes.length) % orbitalNodes.length
    nodeButtonRefs.current[orbitalNodes[nextIndex].id]?.focus()
  }

  return (
    <div className="engineering-core" ref={coreRef}>
      <div className="core-heading">
        <span>SYSTEM ARCHITECTURE / 01</span>
        <span>INTERACTIVE ENGINEERING CORE</span>
      </div>
      <p className="screen-reader-only" aria-live="polite" aria-atomic="true">
        {activeModule ? `${activeModule.label} selected. ${activeModule.description}` : "Select one of the five engineering modules."}
      </p>

      <div className="core-layout">
        <div className="core-visual">
          <div className="core-stage" aria-label="Five engineering modules orbit the central reactor">
            <svg className="core-geometry" viewBox="0 0 600 430" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="core-active-link" x1="0" x2="1"><stop stopColor="#f1c987" /><stop offset="1" stopColor="#d74747" /></linearGradient>
                <filter id="core-link-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                <filter id="orbit-point-glow" x="-200%" y="-200%" width="400%" height="400%"><feGaussianBlur stdDeviation="2.2" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              <g className="orbital-layer orbital-layer-outer">
                <ellipse className="orbit-track orbit-track-wide" cx="300" cy="290" rx="279" ry="111" />
                <ellipse className="orbit-segment orbit-segment-outer" cx="300" cy="290" rx="270" ry="107" />
                <ellipse className="orbit-hairline" cx="300" cy="290" rx="258" ry="101" />
                <RadialMarks count={84} radius={282} verticalScale={0.395} />
                <ellipse className="orbit-highlight orbit-highlight-outer" cx="300" cy="290" rx="279" ry="111" />
                <circle className="orbit-rivet" cx="497" cy="213" r="2.1" />
                <circle className="orbit-rivet" cx="102" cy="366" r="1.8" />
              </g>
              <g className="orbital-layer orbital-layer-middle">
                <ellipse className="orbit-track orbit-track-mid" cx="300" cy="290" rx="224" ry="82" />
                <ellipse className="orbit-segment orbit-segment-middle" cx="300" cy="290" rx="215" ry="78" />
                <RadialMarks count={60} radius={225} verticalScale={0.365} />
                <ellipse className="orbit-highlight orbit-highlight-middle" cx="300" cy="290" rx="224" ry="82" />
                <circle className="orbit-rivet" cx="421" cy="244" r="1.7" />
                <circle className="orbit-rivet" cx="176" cy="337" r="1.7" />
              </g>
              <g className="orbital-layer orbital-layer-inner">
                <ellipse className="orbit-track orbit-track-inner" cx="300" cy="290" rx="166" ry="54" />
                <ellipse className="orbit-segment orbit-segment-inner" cx="300" cy="290" rx="157" ry="51" />
                <RadialMarks count={48} radius={167} verticalScale={0.325} />
                <ellipse className="orbit-highlight orbit-highlight-inner" cx="300" cy="290" rx="166" ry="54" />
              </g>
              <g className="satellite-path satellite-path-outer" transform="translate(300 290) scale(1 .395) translate(-300 -290)">
                <g className="satellite-rotor satellite-rotor-outer"><circle cx="300" cy="8" r="3.2" className="orbit-light-gold" filter="url(#orbit-point-glow)" /><circle cx="300" cy="8" r="1.1" className="orbit-light-core" /></g>
              </g>
              <g className="satellite-path satellite-path-middle" transform="translate(300 290) scale(1 .365) translate(-300 -290)">
                <g className="satellite-rotor satellite-rotor-middle"><circle cx="300" cy="65" r="2.6" className="orbit-light-red" filter="url(#orbit-point-glow)" /><circle cx="300" cy="65" r=".9" className="orbit-light-core" /></g>
              </g>
              <g className="satellite-path satellite-path-inner" transform="translate(300 290) scale(1 .325) translate(-300 -290)">
                <g className="satellite-rotor satellite-rotor-inner"><circle cx="300" cy="123" r="2.3" className="orbit-light-gold" filter="url(#orbit-point-glow)" /><circle cx="300" cy="123" r=".8" className="orbit-light-core" /></g>
              </g>
              {orbitalNodes.map((node, index) => {
                const position = arcPositions[(index - activeIndex + orbitalNodes.length) % orbitalNodes.length]
                const isActive = highlightedNode === node.id
                const x = position.x * 6
                const y = position.y * 4.3
                return <path key={node.id} d={`M 300 290 C 300 290, ${x * 0.76} ${y + 30}, ${x} ${y}`} className={isActive ? "connection-link is-lit" : "connection-link"} />
              })}
              {activeModule && (
                <g className="selected-module-connection" aria-hidden="true">
                  <motion.path
                    className="panel-connection"
                    d={panelConnectionPath}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ d: panelConnectionPath, opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.38, ease: "easeOut" }}
                    filter="url(#core-link-glow)"
                  />
                  <path className="panel-connection-trail" d={panelConnectionPath} />
                  <circle className="panel-connection-light" r="3.2" filter="url(#orbit-point-glow)">
                    {!reduceMotion && <animateMotion dur="3.6s" repeatCount="indefinite" path={panelConnectionPath} />}
                  </circle>
                </g>
              )}
            </svg>

            <div className="reactor-core" role="img" aria-label="DM engineering core reactor">
              <span className="reactor-halo" />
              <div className="reactor-art" aria-hidden="true">
                <img src="/images/engineering-core/reactor-base.png" alt="" decoding="async" />
              </div>
              <svg className="reactor-technical" viewBox="0 0 100 100" aria-hidden="true">
                <circle className="technical-track track-faint" cx="50" cy="50" r="48.2" />
                <circle className="technical-track track-segmented" cx="50" cy="50" r="45.8" />
                <circle className="technical-track track-ticks" cx="50" cy="50" r="52.2" />
                <path className="technical-arc arc-crimson" d="M 12 69 A 45 45 0 0 1 22 19" />
                <path className="technical-arc arc-gold" d="M 78 16 A 45 45 0 0 1 91 56" />
                <path className="technical-arc arc-inner" d="M 18 77 A 43 43 0 0 0 73 88" />
                <g className="technical-markers"><circle cx="50" cy="2.7" r=".9" /><circle cx="97.3" cy="50" r=".8" /><circle cx="50" cy="97.3" r=".9" /><circle cx="2.7" cy="50" r=".8" /></g>
              </svg>
              <span className="reactor-orbit reactor-orbit-slow" aria-hidden="true" />
              <span className="reactor-orbit reactor-orbit-reverse" aria-hidden="true" />
              <span className="reactor-indicator indicator-one" aria-hidden="true" />
              <span className="reactor-indicator indicator-two" aria-hidden="true" />
            </div>

            {orbitalNodes.map((node, index) => {
              const position = arcPositions[(index - activeIndex + orbitalNodes.length) % orbitalNodes.length]
              const selected = activeNode === node.id
              const dimmed = highlightedNode && highlightedNode !== node.id
              return (
                <motion.button
                  key={node.id}
                  ref={(element) => { nodeButtonRefs.current[node.id] = element }}
                  type="button"
                  className={`orbit-node${selected ? " selected" : ""}${dimmed ? " dimmed" : ""}`}
                  animate={{ left: `${position.x}%`, top: `${position.y}%`, scale: selected && !reduceMotion ? 1 : position.depth, rotate: position.rotate }}
                  transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
                  onPointerEnter={() => setHoveredNode(node.id)}
                  onPointerLeave={() => setHoveredNode(null)}
                  onFocus={() => setFocusedNode(node.id)}
                  onBlur={() => setFocusedNode(null)}
                  onKeyDown={(event) => handleNodeKeyDown(event, index)}
                  onClick={() => setActiveNode(selected ? null : node.id)}
                  aria-pressed={selected}
                  aria-label={`Explore ${node.label}`}
                >
                  <NodeIcon name={node.icon} />
                  <span className="node-label">{node.shortLabel}</span>
                </motion.button>
              )
            })}
            <span className="stage-coordinate stage-coordinate-left">01 — 05 / SYSTEM NODES</span>
          </div>
          <div className="core-footer"><span>INPUT / COMPUTATION / OUTPUT</span><span>ENGINEERED CONNECTIONS</span></div>
        </div>

        <aside className="module-panel" aria-label="Engineering module details">
          <svg className="module-panel-frame" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="module-frame-metal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f0cb8b" />
                <stop offset=".38" stopColor="#79534a" />
                <stop offset=".72" stopColor="#9a403c" />
                <stop offset="1" stopColor="#e25b4e" />
              </linearGradient>
              <linearGradient id="module-frame-rail" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#f5d39a" />
                <stop offset=".42" stopColor="#8b5a49" />
                <stop offset="1" stopColor="#d65449" />
              </linearGradient>
              <filter id="module-frame-glow" x="-20%" y="-25%" width="140%" height="150%">
                <feGaussianBlur stdDeviation="3" result="edgeGlow" />
                <feMerge><feMergeNode in="edgeGlow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path className="frame-shadow-path" d="M 40 5 H 935 L 995 65 V 574 L 936 635 H 58 L 5 582 V 61 Z" />
            <path className="frame-outline frame-outline-outer" d="M 40 5 H 935 L 995 65 V 574 L 936 635 H 58 L 5 582 V 61 Z" />
            <path className="frame-outline frame-outline-inner" d="M 49 14 H 929 L 985 70 V 569 L 931 626 H 62 L 15 578 V 66 Z" />
            <path className="frame-outline frame-outline-bezel" d="M 70 23 H 918 L 976 81 V 558 L 921 615 H 69 L 25 571 V 77 Z" />
            <path className="frame-rail frame-rail-top" d="M 64 7 H 184 M 200 7 H 329 L 342 15 H 464 M 502 10 H 610 M 731 7 H 909 L 989 69" />
            <path className="frame-rail frame-rail-bottom" d="M 67 633 H 174 M 194 633 H 254 M 773 633 H 890 M 910 630 H 931 L 989 573" />
            <path className="frame-rail frame-rail-left" d="M 5 122 V 219 M 5 278 V 512 M 8 526 V 579 L 60 629 H 108" />
            <path className="frame-rail frame-rail-right" d="M 995 126 V 251 M 995 292 V 505 M 990 520 V 574 L 936 630 H 894" />
            <path className="frame-corner-detail" d="M 8 112 V 65 L 47 25 H 95 M 124 25 H 166 M 904 12 H 933 L 985 64 V 106 M 956 106 V 146 M 10 534 V 579 L 60 629 H 108 M 889 630 H 937 L 990 576 V 531 M 954 492 V 520" />
            <path className="frame-joints" d="M 337 6 L 348 12 H 406 M 594 7 H 624 L 633 12 H 681 M 324 633 L 335 627 H 388 M 610 632 H 649 L 657 627 H 714" />
            <path className="frame-energy-run" d="M 40 5 H 935 L 995 65 V 574 L 936 635 H 58 L 5 582 V 61 Z" />
            <circle className="frame-light frame-light-gold" cx="47" cy="24" r="2.4" />
            <circle className="frame-light frame-light-red" cx="950" cy="34" r="2.2" />
            <circle className="frame-light frame-light-gold" cx="59" cy="618" r="2" />
            <circle className="frame-light frame-light-red" cx="976" cy="572" r="1.8" />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            {activeModule ? (
              <motion.div key={activeModule.id} className="module-panel-content" role="region" aria-labelledby={`module-title-${activeModule.id}`} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}>
                <div className="panel-topline"><span className="information-label">MODULE / {String(activeIndex + 1).padStart(2, "0")} / 05</span><div className="panel-controls"><button type="button" onClick={() => selectRelative(-1)} aria-label="Previous engineering module">‹</button><button type="button" onClick={() => selectRelative(1)} aria-label="Next engineering module">›</button></div></div>
                <div className="module-intro"><div className="module-icon-tile"><NodeIcon name={activeModule.icon} /></div><div><h3 id={`module-title-${activeModule.id}`}>{activeModule.label}</h3><p>{activeModule.description}</p></div></div>
                <div className="panel-divider" />
                <span className="panel-section-label">TECHNOLOGIES</span>
                <div className="technology-list" aria-label="Technologies">{activeModule.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="panel-lower-grid">
                  <div><span className="panel-section-label">RELATED PROJECTS</span><ul>{activeModule.projects.map((project) => <li key={project}>{project}</li>)}</ul></div>
                  <div><span className="panel-section-label">FOCUS AREAS</span><ul>{activeModule.focusAreas.map((area) => <li key={area}>{area}</li>)}</ul></div>
                </div>
                <button type="button" className="close-module" onClick={() => { setActiveNode(null); nodeButtonRefs.current[activeNode]?.focus() }}>CLOSE MODULE <span aria-hidden="true">×</span></button>
              </motion.div>
            ) : (
              <motion.div key="module-overview" className="module-panel-content module-overview" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                <span className="information-label">SYSTEM OVERVIEW / 05 MODULES</span><h3>Connected disciplines</h3><p>Select a module in the orbital system to explore its role, tools and related work.</p><div className="overview-rule" aria-hidden="true" /><span className="overview-hint">SELECT OR FOCUS A NODE TO TRACE ITS CONNECTION</span>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </div>
  )
}

export default EngineeringCore
