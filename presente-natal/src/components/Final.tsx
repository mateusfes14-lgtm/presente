import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Final() {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const messages = [
    "Análise completa!",
    "E isso é apenas uma parte…",
    "Você é mais incrível do que qualquer laudo pode mostrar.",
    "Obrigado por existir exatamente do jeito que você é. 💙"
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="final-screen"
    >
      {/* Confeite */}
      {showConfetti && (
        <div className="confetti">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="confetti-piece"
              style={{
                backgroundColor: ['#f472b6', '#ec4899', '#d1d5db', '#9d174d'][Math.floor(Math.random() * 4)],
                left: `${Math.random() * 100}%`
              }}
              initial={{ y: -100, rotate: 0 }}
              animate={{ 
                y: window.innerHeight + 100,
                rotate: 360,
                x: Math.random() * 100 - 50
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      {/* Conteúdo principal */}
      <div className="final-content">
        {/* Badge do laboratório finalizado */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="certificate-badge"
        >
          <div className="badge-icon">🏆</div>
          <div className="badge-text">LAUDO FINAL</div>
          <div className="badge-sub">Exame Concluído</div>
        </motion.div>

        {/* Mensagens sequenciais */}
        <div className="final-messages">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.8 + 0.5 }}
              className="final-message"
            >
              {msg}
            </motion.div>
          ))}
        </div>

        {/* Carimbo oficial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.5, type: "spring" }}
          className="official-stamp"
        >
          <div className="stamp-content">
            <div className="stamp-title">CARIMBO OFICIAL</div>
            <div className="stamp-line">————————</div>
            <div className="stamp-text">APROVADA</div>
            <div className="stamp-date">{new Date().toLocaleDateString('pt-BR')}</div>
          </div>
        </motion.div>

        {/* Assinatura */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
          className="signature"
        >
          <div className="signature-line">_______________________</div>
          <div className="signature-text">Com carinho,</div>
          <div className="signature-name">Mateus Santos</div>
          <div className="signature-title">Laboratório de Análises de Qualidades Humanas</div>
        </motion.div>

        {/* Coração pulsante */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="final-heart"
        >
          💙
        </motion.div>
      </div>

      {/* Efeitos de brilho */}
      <div className="glow-effects">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{ 
              opacity: [0, 0.8, 0],
              scale: [1, 1.5, 1]
            }}
            transition={{
              repeat: Infinity,
              duration: Math.random() * 4 + 2,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
    </motion.section>
  )
}