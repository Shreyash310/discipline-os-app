import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { ShieldAlert, Wind, Heart, Clock, CheckCircle, RotateCcw, AlertTriangle } from 'lucide-react'

const TRIGGERS = ['Boredom', 'Stress', 'Loneliness', 'Social Pressure', 'Habit/Routine', 'Anxiety', 'Other']

const BREATHING_PATTERNS = [
    { name: 'Box Breathing', inhale: 4, hold1: 4, exhale: 4, hold2: 4, desc: 'Equal intervals for calm focus' },
    { name: '4-7-8 Relaxing', inhale: 4, hold1: 7, exhale: 8, hold2: 0, desc: 'Deep relaxation technique' },
]

export default function EmergencyPage() {
    const { logUrge, logRelapse } = useAuth()
    const [phase, setPhase] = useState('initial') // initial, breathing, survived, relapsed
    const [trigger, setTrigger] = useState('')
    const [breathPhase, setBreathPhase] = useState('') // inhale, hold, exhale, hold2
    const [breathCount, setBreathCount] = useState(0)
    const [pattern] = useState(BREATHING_PATTERNS[0])
    const [timer, setTimer] = useState(0)
    const [showRelapseForm, setShowRelapseForm] = useState(false)
    const [relapseReason, setRelapseReason] = useState('')
    const intervalRef = useRef(null)
    const startTimeRef = useRef(null)

    const stopBreathing = useCallback(() => {
        clearInterval(intervalRef.current)
        setBreathPhase('')
    }, [])

    useEffect(() => {
        if (phase === 'breathing') {
            startTimeRef.current = Date.now()
            const timerInterval = setInterval(() => {
                setTimer(Math.floor((Date.now() - startTimeRef.current) / 1000))
            }, 1000)

            let cycle = 0
            const totalCycle = pattern.inhale + pattern.hold1 + pattern.exhale + pattern.hold2
            let elapsed = 0

            function runBreath() {
                const pos = elapsed % totalCycle
                if (pos < pattern.inhale) setBreathPhase('Breathe In')
                else if (pos < pattern.inhale + pattern.hold1) setBreathPhase('Hold')
                else if (pos < pattern.inhale + pattern.hold1 + pattern.exhale) setBreathPhase('Breathe Out')
                else setBreathPhase('Hold')
                elapsed++
                if (elapsed % totalCycle === 0) {
                    cycle++
                    setBreathCount(cycle)
                }
            }

            runBreath()
            intervalRef.current = setInterval(runBreath, 1000)

            return () => { clearInterval(intervalRef.current); clearInterval(timerInterval) }
        }
    }, [phase, pattern, stopBreathing])

    function handleStartBreathing() {
        setPhase('breathing')
        setBreathCount(0)
        setTimer(0)
    }

    function handleSurvived() {
        stopBreathing()
        const duration = Math.floor((Date.now() - (startTimeRef.current || Date.now())) / 1000)
        logUrge({ survived: true, trigger, duration })
        setPhase('survived')
    }

    function handleRelapse() {
        stopBreathing()
        setShowRelapseForm(true)
    }

    function submitRelapse() {
        const duration = Math.floor((Date.now() - (startTimeRef.current || Date.now())) / 1000)
        logUrge({ survived: false, trigger, duration })
        logRelapse(relapseReason || trigger || 'Unknown')
        setPhase('relapsed')
        setShowRelapseForm(false)
    }

    function reset() {
        setPhase('initial')
        setTrigger('')
        setBreathPhase('')
        setBreathCount(0)
        setTimer(0)
        setShowRelapseForm(false)
        setRelapseReason('')
    }

    const breatheCircleSize = breathPhase === 'Breathe In' ? 200 : breathPhase === 'Breathe Out' ? 120 : 160

    return (
        <>
            <Navbar />
            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)', padding: 'var(--spacing-2xl)',
                minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <div style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>

                    {/* Initial State */}
                    {phase === 'initial' && (
                        <div className="animate-fade-in-up">
                            <div style={{
                                width: 80, height: 80, borderRadius: '50%',
                                background: 'rgba(239, 68, 68, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto var(--spacing-lg)',
                                animation: 'pulse 2s ease-in-out infinite'
                            }}>
                                <ShieldAlert size={40} color="var(--accent-danger)" />
                            </div>
                            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-sm)' }}>
                                Feeling an Urge?
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-2xl)', lineHeight: 1.7 }}>
                                You're stronger than this moment. Let's breathe through it together.
                                Most urges pass within <strong>5 minutes</strong>.
                            </p>

                            {/* Trigger Selection */}
                            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                                <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-md)' }}>
                                    What triggered this? (optional)
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                                    {TRIGGERS.map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTrigger(trigger === t ? '' : t)}
                                            style={{
                                                padding: '8px 14px', borderRadius: 8,
                                                background: trigger === t ? 'rgba(124, 58, 237, 0.2)' : 'var(--bg-card)',
                                                border: `1px solid ${trigger === t ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                                                color: trigger === t ? 'var(--text-primary)' : 'var(--text-secondary)',
                                                fontSize: 'var(--font-size-sm)', cursor: 'pointer',
                                                transition: 'all var(--transition-fast)'
                                            }}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button className="btn btn-primary btn-lg" onClick={handleStartBreathing}
                                style={{ animation: 'glow 2s ease-in-out infinite' }}>
                                <Wind size={20} /> Start Breathing Exercise
                            </button>
                        </div>
                    )}

                    {/* Breathing State */}
                    {phase === 'breathing' && !showRelapseForm && (
                        <div className="animate-fade-in">
                            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-lg)' }}>
                                {pattern.name} • Cycle {breathCount + 1}
                            </p>

                            {/* Breathing Circle */}
                            <div style={{
                                width: 220, height: 220, margin: '0 auto var(--spacing-xl)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                position: 'relative'
                            }}>
                                <div style={{
                                    width: breatheCircleSize, height: breatheCircleSize,
                                    borderRadius: '50%',
                                    background: breathPhase === 'Breathe In'
                                        ? 'radial-gradient(circle, rgba(6, 214, 160, 0.3), rgba(6, 214, 160, 0.05))'
                                        : breathPhase === 'Breathe Out'
                                            ? 'radial-gradient(circle, rgba(124, 58, 237, 0.3), rgba(124, 58, 237, 0.05))'
                                            : 'radial-gradient(circle, rgba(59, 130, 246, 0.3), rgba(59, 130, 246, 0.05))',
                                    border: `2px solid ${breathPhase === 'Breathe In' ? '#06d6a0' : breathPhase === 'Breathe Out' ? '#7c3aed' : '#3b82f6'}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexDirection: 'column',
                                    transition: 'all 1s ease-in-out'
                                }}>
                                    <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, marginBottom: 4 }}>
                                        {breathPhase}
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)',
                                marginBottom: 'var(--spacing-xl)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                            }}>
                                <Clock size={14} /> {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')} elapsed
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button className="btn btn-primary" onClick={handleSurvived}>
                                    <CheckCircle size={18} /> I Survived It 💪
                                </button>
                                <button className="btn btn-secondary" onClick={handleRelapse}>
                                    <AlertTriangle size={18} /> I Gave In
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Relapse Form */}
                    {showRelapseForm && (
                        <div className="card animate-scale-in" style={{ textAlign: 'left' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-md)' }}>
                                It's okay. Let's learn from this.
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)' }}>
                                Tracking relapses helps identify patterns. You'll get stronger.
                            </p>
                            <div className="form-group" style={{ marginBottom: 'var(--spacing-md)' }}>
                                <label className="form-label">What led to this?</label>
                                <select
                                    className="form-input"
                                    value={relapseReason}
                                    onChange={e => setRelapseReason(e.target.value)}
                                    style={{ width: '100%' }}
                                >
                                    <option value="">Select a reason...</option>
                                    {TRIGGERS.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <button className="btn btn-primary btn-full" onClick={submitRelapse}>
                                Log & Move Forward
                            </button>
                        </div>
                    )}

                    {/* Survived State */}
                    {phase === 'survived' && (
                        <div className="animate-bounce-in">
                            <div style={{
                                width: 100, height: 100, borderRadius: '50%',
                                background: 'rgba(6, 214, 160, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto var(--spacing-lg)',
                                boxShadow: 'var(--shadow-glow-success)'
                            }}>
                                <Heart size={48} color="var(--accent-secondary)" />
                            </div>
                            <h2 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-sm)' }}>
                                You're a Warrior 🛡️
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)', lineHeight: 1.7 }}>
                                You resisted the urge. Every time you win, your brain rewires.
                                {trigger && <><br />Trigger identified: <strong>{trigger}</strong></>}
                            </p>
                            <button className="btn btn-primary" onClick={reset}>
                                <RotateCcw size={18} /> Done
                            </button>
                        </div>
                    )}

                    {/* Relapsed State */}
                    {phase === 'relapsed' && (
                        <div className="animate-fade-in">
                            <div style={{
                                width: 100, height: 100, borderRadius: '50%',
                                background: 'rgba(245, 158, 11, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto var(--spacing-lg)'
                            }}>
                                <Heart size={48} color="var(--accent-warning)" />
                            </div>
                            <h2 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-sm)' }}>
                                Every Champion Falls
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)', lineHeight: 1.7 }}>
                                What matters is that you're here, tracking, and fighting.
                                Your streak resets, but your experience doesn't.
                            </p>
                            <button className="btn btn-primary" onClick={reset}>
                                <RotateCcw size={18} /> Start Again Strong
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
