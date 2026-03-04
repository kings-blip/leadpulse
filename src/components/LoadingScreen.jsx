import { useEffect, useState } from 'react'

function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); return 100 }
        return prev + 1.4
      })
    }, 28)
    const timer1 = setTimeout(() => setFade(true), 2600)
    const timer2 = setTimeout(() => onDone(), 3200)
    return () => { clearInterval(interval); clearTimeout(timer1); clearTimeout(timer2) }
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .ls-logo { animation: fadeUp 0.5s ease forwards; }
        .ls-title { animation: fadeUp 0.5s ease forwards 0.15s; opacity:0; }
        .ls-sub { animation: fadeUp 0.5s ease forwards 0.25s; opacity:0; }
        .ls-bar { animation: fadeUp 0.5s ease forwards 0.35s; opacity:0; }
      `}</style>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 50, background: '#0D0D0D',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        transition: 'opacity 0.6s ease', opacity: fade ? 0 : 1, pointerEvents: fade ? 'none' : 'all',
        fontFamily: 'Inter, sans-serif',
      }}>
        <div className="ls-logo" style={{ marginBottom: '20px' }}>
          <div style={{
            width: '56px', height: '56px', background: '#fff', borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px',
          }}>🔥</div>
        </div>
        <h1 className="ls-title" style={{ fontSize: '20px', fontWeight: 600, color: '#fff', margin: '0 0 6px', letterSpacing: '-0.3px' }}>
          LeadPulse
        </h1>
        <p className="ls-sub" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: '0 0 40px' }}>
          Never miss a lead again
        </p>
        <div className="ls-bar" style={{ width: '120px' }}>
          <div style={{ height: '2px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${Math.min(progress, 100)}%`,
              background: '#0066FF', borderRadius: '999px', transition: 'width 0.08s linear',
            }} />
          </div>
        </div>
      </div>
    </>
  )
}

export default LoadingScreen