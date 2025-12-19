import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Intro({ onStart }: { onStart: () => void }) {
  const [showBtn, setShowBtn] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  
  const texts = [
    "Nem tudo o que eu admiro em você",
    "cabe em palavras simples…",
    "Precisa de uma análise mais profunda."
  ]

  useEffect(() => {
    // Anima o texto sequencialmente
    const timer = setTimeout(() => {
      if (textIndex < texts.length - 1) {
        setTextIndex(prev => prev + 1)
      } else {
        setShowBtn(true)
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [textIndex])

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="intro-screen"
    >
      {/* Laboratório de fundo */}
      <div className="lab-background">
        <div className="lab-equipment">
          <div className="test-tube">🧪</div>
          <div className="beaker">🧫</div>
          <div className="petri-dish">🥼</div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="intro-content">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="intro-icon"
        >
          🥼
        </motion.div>

        <div className="intro-text">
          {texts.slice(0, textIndex + 1).map((text, index) => (
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.8 }}
              className="intro-line"
            >
              {text}
            </motion.h1>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2.5 }}
          className="intro-subtitle"
        >
          Laboratório de Análises de Qualidades Humanas
        </motion.p>

        {/* Botão animado */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={showBtn ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="intro-btn-container"
        >
          {showBtn && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="intro-btn"
            >
              <span>Iniciar Análise Clínica</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                🔍
              </motion.span>
            </motion.button>
          )}
        </motion.div>

        {/* Instrução sutil */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 3 }}
          className="intro-hint"
        >
          Prepare-se para uma análise detalhada
        </motion.p>
      </div>

      {/* Efeitos de partículas */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ 
              opacity: [0, 1, 0],
              y: [0, Math.random() * 100 + 50]
            }}
            transition={{
              delay: Math.random() * 2,
              repeat: Infinity,
              duration: Math.random() * 3 + 2
            }}
          />
        ))}
      </div>

    </motion.section>
  )
}