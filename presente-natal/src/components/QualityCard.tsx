import { motion } from 'framer-motion'
import type { Quality } from '../types/Quality'

interface Props {
  quality: Quality
  isOpen: boolean
  onOpen: () => void
  currentIndex: number
  total: number
}

export default function QualityCard({
  quality,
  isOpen,
  onOpen,
  currentIndex,
  total
}: Props) {

  return (
    <div className="quality-slide">
      {/* Header */}
      <div className="lab-header-slide">
        <span className="lab-icon">🧪</span>
        <h1>Laboratório de Análises Clínicas</h1>
        <p>Laudo Técnico de Qualidades Humanas</p>
      </div>

      {/* Progresso */}
      <div className="progress-indicator">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
          />
        </div>
        <div className="progress-text">
          Laudo {currentIndex + 1} de {total}
        </div>
      </div>

      {/* Card */}
      <motion.div
        className={`card ${isOpen ? 'open' : 'closed'}`}
        onClick={!isOpen ? onOpen : undefined}
        whileHover={!isOpen ? { scale: 1.02 } : {}}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {isOpen ? (
          <motion.div
            className="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="quality-header">
              <h2>{quality.icon} {quality.title}</h2>
              <small>{quality.subtitle}</small>
            </div>

            <div className="laudo-content">
              <pre>{quality.text}</pre>
            </div>

            <div className="laudo-meta">
              <div className="laudo-info">
                <strong>Método:</strong> Observação etográfica longitudinal
              </div>
              <div className="laudo-info">
                <strong>Paciente:</strong> Érica Fernandes
              </div>
              <div className="laudo-info">
                <strong>Data da Coleta:</strong> Período integral de amizade
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="seal-container">
            <motion.div
              className="seal-only"
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💌
            </motion.div>
            <p className="open-instruction">Clique para abrir este laudo</p>
            <small className="card-number">Laudo #{currentIndex + 1}</small>
          </div>
        )}
      </motion.div>

      <div className="slide-hint">
        {isOpen
          ? 'Use ← → do teclado para navegar'
          : 'Clique na carta para revelar o laudo'}
      </div>
    </div>
  )
}
