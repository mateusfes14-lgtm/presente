import { useEffect, useState } from 'react'
import Intro from './components/Intro'
import Qualities from './components/Qualities'
import Final from './components/Final'

export default function App() {
  const [stage, setStage] = useState<'intro' | 'qualities' | 'final'>('intro')
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024) // 1024px = desktop
    }

    checkScreen()
    window.addEventListener('resize', checkScreen)
    return () => window.removeEventListener('resize', checkScreen)
  }, [])

  if (!isDesktop) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '20px',
          fontSize: '18px'
        }}
      >
        ⚠️ Este conteúdo está disponível apenas para PC.<br />
        Por favor, acesse pelo computador.
      </div>
    )
  }

  return (
    <div className="app">
      {stage === 'intro' && (
        <Intro onStart={() => setStage('qualities')} />
      )}

      {stage === 'qualities' && (
        <Qualities onFinish={() => setStage('final')} />
      )}

      {stage === 'final' && <Final />}
    </div>
  )
}
