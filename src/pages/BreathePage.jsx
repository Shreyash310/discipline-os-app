import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import { Wind, Play, RotateCcw } from 'lucide-react'

const PATTERNS = [
    { name: 'Box Breathing', desc: 'Equal intervals for calm', inhale: 4, hold1: 4, exhale: 4, hold2: 4, color: '#7c3aed' },
    { name: '4-7-8 Relaxing', desc: 'Deep relaxation', inhale: 4, hold1: 7, exhale: 8, hold2: 0, color: '#3b82f6' },
    { name: 'Calm Breath', desc: 'Simple calming', inhale: 4, hold1: 2, exhale: 6, hold2: 0, color: '#06d6a0' },
    { name: 'Energizing', desc: 'Quick energy boost', inhale: 6, hold1: 0, exhale: 2, hold2: 0, color: '#f59e0b' },
]

export default function BreathePage() {
    const [selectedPattern, setSelectedPattern] = useState(PATTERNS[0])
    const [isRunning, setIsRunning] = useState(false)
    const [phase, setPhase] = useState('')
    const [cycles, setCycles] = useState(0)
    const [elapsed, setElapsed] = useState(0)
    const [circleSize, setCircleSize] = useState(140)
    const intervalRef = useRef(null)

    useEffect(() => {
        if (!isRunning) return

        let tick = 0
        const p = selectedPattern
        const total = p.inhale + p.hold1 + p.exhale + p.hold2

        function run() {
            const pos = tick % total
            if (pos < p.inhale) {
                setPhase('Breathe In')
                setCircleSize(140 + ((pos + 1) / p.inhale) * 80)
            } else if (pos < p.inhale + p.hold1) {
                setPhase('Hold')
                setCircleSize(220)
            } else if (pos < p.inhale + p.hold1 + p.exhale) {
                const exhalePos = pos - p.inhale - p.hold1
                setPhase('Breathe Out')
                setCircleSize(220 - ((exhalePos + 1) / p.exhale) * 80)
            } else {
                setPhase('Hold')
                setCircleSize(140)
            }
            tick++
            setElapsed(tick)
            if (tick % total === 0) setCycles(c => c + 1)
        }

        run()
        intervalRef.current = setInterval(run, 1000)
        return () => clearInterval(intervalRef.current)
    }, [isRunning, selectedPattern])

    function start() {
        setIsRunning(true)
        setCycles(0)
        setElapsed(0)
    }

    function stop() {
        setIsRunning(false)
        clearInterval(intervalRef.current)
        setPhase('')
        setCircleSize(140)
    }

    return (
        <>
            <Navbar />
            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)', padding: 'var(--spacing-2xl)',
                minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <div style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
                    {!isRunning ? (
                        <div className="animate-fade-in-up">
                            <div style={{
                                width: 72, height: 72, borderRadius: '50%',
                                background: 'rgba(124, 58, 237, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto var(--spacing-lg)',
                                animation: 'float 3s ease-in-out infinite'
                            }}>
                                <Wind size={32} color="var(--accent-primary)" />
                            </div>
                            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-sm)' }}>
                                Guided Breathing
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-2xl)' }}>
                                Choose a pattern and breathe with intention
                            </p>

                            <div style={{
                                display: 'grid', gridTemplateColumns: '1fr 1fr',
                                gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-2xl)'
                            }}>
                                {PATTERNS.map(p => (
                                    <button
                                        key={p.name}
                                        onClick={() => setSelectedPattern(p)}
                                        style={{
                                            padding: 'var(--spacing-md)',
                                            borderRadius: 'var(--border-radius)',
                                            background: selectedPattern.name === p.name ? `${p.color}15` : 'var(--bg-card)',
                                            border: `2px solid ${selectedPattern.name === p.name ? p.color : 'var(--border-color)'}`,
                                            cursor: 'pointer', textAlign: 'left',
                                            color: 'var(--text-primary)',
                                            transition: 'all var(--transition-fast)'
                                        }}
                                    >
                                        <div style={{ fontWeight: 700, fontSize: 'var(--font-size-sm)', marginBottom: 2 }}>
                                            {p.name}
                                        </div>
                                        <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                                            {p.desc}
                                        </div>
                                        <div style={{ fontSize: 'var(--font-size-xs)', color: p.color, marginTop: 4, fontWeight: 600 }}>
                                            {p.inhale}-{p.hold1}-{p.exhale}{p.hold2 ? `-${p.hold2}` : ''}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <button className="btn btn-primary btn-lg" onClick={start}>
                                <Play size={20} /> Begin Session
                            </button>
                        </div>
                    ) : (
                        <div className="animate-fade-in">
                            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-lg)' }}>
                                {selectedPattern.name} • Cycle {cycles + 1}
                            </p>

                            <div style={{
                                width: 240, height: 240, margin: '0 auto var(--spacing-xl)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <div style={{
                                    width: circleSize, height: circleSize,
                                    borderRadius: '50%',
                                    background: `radial-gradient(circle, ${selectedPattern.color}40, ${selectedPattern.color}10)`,
                                    border: `2px solid ${selectedPattern.color}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 1s ease-in-out'
                                }}>
                                    <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700 }}>
                                        {phase}
                                    </span>
                                </div>
                            </div>

                            <div style={{
                                color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)',
                                marginBottom: 'var(--spacing-xl)'
                            }}>
                                {Math.floor(elapsed / 60)}:{(elapsed % 60).toString().padStart(2, '0')} • {cycles} cycles completed
                            </div>

                            <button className="btn btn-secondary" onClick={stop}>
                                <RotateCcw size={18} /> Stop
                            </button>
                        </div>
                    )}
                </div>
            </main>
            <style>{`
        @media (max-width: 768px) {
          main { margin-left: 0 !important; padding: var(--spacing-lg) var(--spacing-md) !important;
            padding-top: calc(var(--navbar-height) + var(--spacing-lg)) !important;
            padding-bottom: calc(var(--bottom-nav-height) + var(--spacing-lg)) !important; }
        }
      `}</style>
        </>
    )
}
