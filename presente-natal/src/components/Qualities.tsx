import { useState, useEffect } from 'react'
import { qualities } from '../data/qualities'
import QualityCard from './QualityCard'

interface Props {
  onFinish: () => void
}

export default function Qualities({ onFinish }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [openedCards, setOpenedCards] = useState<boolean[]>(
    new Array(qualities.length).fill(false)
  )

  const handleNext = () => {
    if (currentIndex < qualities.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  const markAsOpened = (index: number) => {
    setOpenedCards(prev => {
      if (prev[index]) return prev
      const updated = [...prev]
      updated[index] = true
      return updated
    })
  }

  // Navegação por teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrevious()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])

  const allOpened = openedCards.every(Boolean)

  return (
    <section className="qualities-slider">
      {/* Card */}
      <QualityCard
        key={qualities[currentIndex].id}
        quality={qualities[currentIndex]}
        isOpen={openedCards[currentIndex]}
        onOpen={() => markAsOpened(currentIndex)}
        currentIndex={currentIndex}
        total={qualities.length}
      />


      {/* CONTROLES FIXOS DO CARROSSEL */}
      <div className="carousel-controls">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          ⬅ Voltar
        </button>

        <span>
          {currentIndex + 1} / {qualities.length}
        </span>

        <button
          onClick={handleNext}
          disabled={currentIndex === qualities.length - 1}
        >
          Avançar ➡
        </button>
      </div>

      {/* BOTÃO FINAL — só aparece quando quiser */}
      {allOpened && (
        <div className="finish-bar">
          <button className="finish-btn" onClick={onFinish}>
            Ver Conclusão Final 💝
          </button>
        </div>
      )}

      {/* Miniaturas */}
      <div className="thumbnails">
        {qualities.map((q, index) => (
          <div
            key={q.id}
            className={`thumbnail 
              ${index === currentIndex ? 'active' : ''} 
              ${openedCards[index] ? 'opened' : ''}
            `}
            onClick={() => setCurrentIndex(index)}
          >
            <span className="thumb-icon">{q.icon}</span>
            <span className="thumb-title">{q.title}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
