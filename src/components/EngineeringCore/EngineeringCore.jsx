
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { orbitalNodes } from "./orbitalData"
import "./EngineeringCore.css"

const positions = [
  { x: 170, y: 35 },
  { x: 305, y: 115 },
  { x: 255, y: 265 },
  { x: 85, y: 265 },
  { x: 35, y: 115 },
]

function EngineeringCore() {
  const [activeNode, setActiveNode] = useState(null)

  return (
    <section className="engineering-core">
      <div className="core-heading">
        <span>SYSTEM ARCHITECTURE / 01</span>
        <span>INTERACTIVE ENGINEERING CORE</span>
      </div>

      <div className="core-stage">
        <svg
          className="core-orbits"
          viewBox="0 0 340 310"
          role="img"
          aria-label="Five interconnected engineering modules around a central core"
        >
          <ellipse cx="170" cy="155" rx="145" ry="65" />
          <ellipse cx="170" cy="155" rx="145" ry="65" transform="rotate(60 170 155)" />
          <ellipse cx="170" cy="155" rx="145" ry="65" transform="rotate(120 170 155)" />

          {positions.map((position, index) => (
            <line
              key={index}
              x1="170"
              y1="155"
              x2={position.x}
              y2={position.y}
              className={activeNode === orbitalNodes[index].id ? "active-connection" : ""}
            />
          ))}
        </svg>

        <motion.div
          className="reactor-core"
          animate={{
            scale: activeNode ? 1.06 : 1,
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="reactor-ring">
            <div className="reactor-center">DM</div>
          </div>
          <span>ENGINEERING CORE</span>
        </motion.div>

        {orbitalNodes.map((node, index) => {
          const position = positions[index]
          const selected = activeNode === node.id

          return (
            <motion.button
              key={node.id}
              type="button"
              className={`orbit-node ${selected ? "selected" : ""}`}
              style={{
                left: `${(position.x / 340) * 100}%`,
                top: `${(position.y / 310) * 100}%`,
              }}
              whileHover={{ scale: 1.16, y: -5 }}
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                setActiveNode(selected ? null : node.id)
              }
              aria-pressed={selected}
              aria-label={`Explore ${node.label}`}
            >
              <motion.span
                className="node-icon"
                animate={{ rotate: selected ? 360 : 0 }}
                transition={{ duration: 0.65 }}
              >
                {["</>", "▤", "✳", "⌘", "▱"][index]}
              </motion.span>
              <span className="node-label">{node.shortLabel}</span>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeNode && (
          <motion.div
            key={activeNode}
            className="node-information"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {orbitalNodes
              .filter((node) => node.id === activeNode)
              .map((node) => (
                <div key={node.id}>
                  <span className="information-label">
                    MODULE / {node.shortLabel}
                  </span>

                  <h3>{node.label}</h3>
                  <p>{node.description}</p>

                  <div className="technology-list">
                    {node.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <button
                    className="close-module"
                    onClick={() => setActiveNode(null)}
                  >
                    CLOSE MODULE ×
                  </button>
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="core-footer">
        <span>INPUT → COMPUTATION → OUTPUT</span>
        <span>ENGINEERED CONNECTIONS</span>
      </div>
    </section>
  )
}

export default EngineeringCore
