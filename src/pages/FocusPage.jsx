import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Confetti from '../components/Confetti'
import { Timer, Play, Square, RotateCcw, CheckCircle, Clock } from 'lucide-react'

const DURATIONS = [
    { value: 25, label: '25 min', desc: 'Pomodoro' },
    { value: 45, label: '45 min', desc: 'Deep Focus' },
    { value: 60, label: '60 min', desc: 'Extended' },
    { value: 90, label: '90 min', desc: 'Deep Dive' },
    { value: 120, label: '120 min', desc: 'Marathon' }
]

export default function FocusPage() {
    const { saveFocusSession, getTodayFocusMinutes } = useAuth()
    const [selectedDuration, setSelectedDuration] = useState(45)
    const [isRunning, setIsRunning] = useState(false)
    const [timeLeft, setTimeLeft] = useState(0)
    const [isComplete, setIsComplete] = useState(false)
    const [confetti, setConfetti] = useState(false)
    const intervalRef = useRef(null)
    const startTimeRef = useRef(null)

    const totalSeconds = selectedDuration * 60
    const todayFocus = getTodayFocusMinutes()

    const handleComplete = useCallback(() => {
        setIsRunning(false)
        setIsComplete(true)
        setConfetti(true)
        clearInterval(intervalRef.current)
        saveFocusSession(selectedDuration)
        setTimeout(() => setConfetti(false), 3000)
    }, [selectedDuration, saveFocusSession])

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        handleComplete()
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
        }
        return () => clearInterval(intervalRef.current)
    }, [isRunning, handleComplete])

    function startSession() {
        setTimeLeft(totalSeconds)
        setIsRunning(true)
        setIsComplete(false)
        startTimeRef.current = Date.now()
    }

    function stopSession() {
        setIsRunning(false)
        clearInterval(intervalRef.current)
        const elapsedMinutes = Math.floor((Date.now() - startTimeRef.current) / 60000)
        if (elapsedMinutes >= 1) {
            saveFocusSession(elapsedMinutes)
        }
        setTimeLeft(0)
    }

    function resetSession() {
        setIsRunning(false)
        setIsComplete(false)
        setTimeLeft(0)
        clearInterval(intervalRef.current)
    }

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }

    const progress = isRunning || timeLeft > 0
        ? ((totalSeconds - timeLeft) / totalSeconds) * 100
        : 0

    const circumference = 2 * Math.PI * 120

    return (
        <>
            <Navbar />
            <Confetti active={confetti} />

            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)',
                padding: 'var(--spacing-2xl)',
                minHeight: '100vh',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <div style={{
                    maxWidth: 500, width: '100%', textAlign: 'center'
                }}>
                    {/* Complete State */}
                    {isComplete ? (
                        <div className="animate-scale-in" style={{
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', gap: 'var(--spacing-lg)'
                        }}>
                            <div style={{
                                width: 100, height: 100, borderRadius: '50%',
                                background: 'rgba(6, 214, 160, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: 'var(--shadow-glow-success)',
                                animation: 'glow 2s ease-in-out infinite'
                            }}>
                                <CheckCircle size={48} color="var(--accent-secondary)" />
                            </div>
                            <div>
                                <h2 style={{
                                    fontSize: 'var(--font-size-3xl)', fontWeight: 800,
                                    marginBottom: 'var(--spacing-sm)'
                                }}>
                                    Deep Work Completed 🎯
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-lg)' }}>
                                    {selectedDuration} minutes of pure focus. Well done.
                                </p>
                            </div>
                            <div className="card" style={{
                                display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                                padding: 'var(--spacing-md) var(--spacing-xl)'
                            }}>
                                <Clock size={20} color="var(--accent-tertiary)" />
                                <span style={{ color: 'var(--text-secondary)' }}>Today's total:</span>
                                <span style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)' }}>
                                    {getTodayFocusMinutes()} min
                                </span>
                            </div>
                            <button className="btn btn-primary" onClick={resetSession}>
                                <RotateCcw size={18} /> Start Another Session
                            </button>
                        </div>
                    ) : isRunning ? (
                        /* Running State */
                        <div className="animate-fade-in">
                            <h2 style={{
                                fontSize: 'var(--font-size-xl)', fontWeight: 600,
                                color: 'var(--text-secondary)',
                                marginBottom: 'var(--spacing-xl)'
                            }}>
                                Stay Focused. No Distractions.
                            </h2>

                            {/* Circular Timer */}
                            <div style={{
                                position: 'relative',
                                width: 280, height: 280,
                                margin: '0 auto var(--spacing-2xl)'
                            }}>
                                <svg width="280" height="280" style={{ transform: 'rotate(-90deg)' }}>
                                    {/* Background circle */}
                                    <circle
                                        cx="140" cy="140" r="120"
                                        fill="none" stroke="var(--bg-elevated)"
                                        strokeWidth="8"
                                    />
                                    {/* Progress circle */}
                                    <circle
                                        cx="140" cy="140" r="120"
                                        fill="none" stroke="url(#timer-gradient)"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={circumference * (1 - progress / 100)}
                                        style={{ transition: 'stroke-dashoffset 1s linear' }}
                                    />
                                    <defs>
                                        <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#7c3aed" />
                                            <stop offset="100%" stopColor="#06d6a0" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    display: 'flex', flexDirection: 'column',
                                    alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <div style={{
                                        fontSize: 'var(--font-size-5xl)', fontWeight: 900,
                                        fontVariantNumeric: 'tabular-nums',
                                        letterSpacing: '0.05em'
                                    }}>
                                        {formatTime(timeLeft)}
                                    </div>
                                    <div style={{
                                        color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)'
                                    }}>
                                        remaining
                                    </div>
                                </div>
                            </div>

                            <button
                                className="btn btn-danger"
                                onClick={stopSession}
                                style={{ minWidth: 160 }}
                            >
                                <Square size={18} /> Stop Session
                            </button>
                        </div>
                    ) : (
                        /* Default State */
                        <div className="animate-fade-in-up">
                            <div style={{
                                width: 72, height: 72, borderRadius: '50%',
                                background: 'rgba(59, 130, 246, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto var(--spacing-lg)',
                                animation: 'float 3s ease-in-out infinite'
                            }}>
                                <Timer size={32} color="var(--accent-tertiary)" />
                            </div>
                            <h1 style={{
                                fontSize: 'var(--font-size-3xl)', fontWeight: 800,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Deep Work Session
                            </h1>
                            <p style={{
                                color: 'var(--text-secondary)',
                                marginBottom: 'var(--spacing-2xl)'
                            }}>
                                Select your duration and focus without distractions.
                            </p>

                            {/* Duration Selector */}
                            <div className="stagger-children" style={{
                                display: 'flex', gap: 'var(--spacing-sm)',
                                justifyContent: 'center', flexWrap: 'wrap',
                                marginBottom: 'var(--spacing-2xl)'
                            }}>
                                {DURATIONS.map(d => (
                                    <button
                                        key={d.value}
                                        onClick={() => setSelectedDuration(d.value)}
                                        style={{
                                            padding: '14px 20px',
                                            borderRadius: 'var(--border-radius)',
                                            background: selectedDuration === d.value
                                                ? 'rgba(124, 58, 237, 0.2)' : 'var(--bg-card)',
                                            border: `2px solid ${selectedDuration === d.value
                                                ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                                            color: selectedDuration === d.value
                                                ? 'var(--text-primary)' : 'var(--text-secondary)',
                                            cursor: 'pointer',
                                            display: 'flex', flexDirection: 'column',
                                            alignItems: 'center', gap: 2,
                                            transition: 'all var(--transition-fast)',
                                            minWidth: 80
                                        }}
                                    >
                                        <span style={{
                                            fontWeight: 700, fontSize: 'var(--font-size-base)'
                                        }}>
                                            {d.label}
                                        </span>
                                        <span style={{
                                            fontSize: 'var(--font-size-xs)',
                                            color: 'var(--text-muted)'
                                        }}>
                                            {d.desc}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <button
                                className="btn btn-primary btn-lg"
                                onClick={startSession}
                                style={{ minWidth: 200, animation: 'glow 2s ease-in-out infinite' }}
                            >
                                <Play size={20} /> Start Focus
                            </button>

                            {todayFocus > 0 && (
                                <div style={{
                                    marginTop: 'var(--spacing-xl)',
                                    color: 'var(--text-muted)',
                                    fontSize: 'var(--font-size-sm)',
                                    display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', gap: 6
                                }}>
                                    <Clock size={14} /> Today's total: {todayFocus} min
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            <style>{`
        @media (max-width: 768px) {
          main {
            margin-left: 0 !important;
            padding: var(--spacing-lg) var(--spacing-md) !important;
            padding-top: calc(var(--navbar-height) + var(--spacing-lg)) !important;
            padding-bottom: calc(var(--bottom-nav-height) + var(--spacing-lg)) !important;
          }
        }
      `}</style>
        </>
    )
}
