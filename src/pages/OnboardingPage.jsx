import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ShieldOff, Cigarette, Smartphone, Dumbbell, Brain, ArrowRight, AlertCircle, Flame, Check } from 'lucide-react'

const paths = [
    {
        id: 'quit-porn',
        label: 'Quit Porn',
        desc: 'Break free from pornography and reclaim your mind.',
        icon: ShieldOff,
        color: '#ef4444',
        gradient: 'linear-gradient(135deg, #ef444420, #ef444405)'
    },
    {
        id: 'quit-smoking',
        label: 'Quit Smoking',
        desc: 'End the cycle. Every smoke-free day is a victory.',
        icon: Cigarette,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #f59e0b20, #f59e0b05)'
    },
    {
        id: 'stop-social-media',
        label: 'Stop Social Media',
        desc: 'Escape the dopamine trap. Reclaim your attention.',
        icon: Smartphone,
        color: '#3b82f6',
        gradient: 'linear-gradient(135deg, #3b82f620, #3b82f605)'
    },
    {
        id: 'build-discipline',
        label: 'Build Discipline',
        desc: 'Forge iron willpower through daily accountability.',
        icon: Dumbbell,
        color: '#7c3aed',
        gradient: 'linear-gradient(135deg, #7c3aed20, #7c3aed05)'
    },
    {
        id: 'focus-deep-work',
        label: 'Focus & Deep Work',
        desc: 'Master undistracted work. Produce at an elite level.',
        icon: Brain,
        color: '#06d6a0',
        gradient: 'linear-gradient(135deg, #06d6a020, #06d6a005)'
    }
]

export default function OnboardingPage() {
    const navigate = useNavigate()
    const { completeOnboarding, isOnboardingComplete } = useAuth()
    const [selected, setSelected] = useState([])
    const [error, setError] = useState('')

    if (isOnboardingComplete) {
        navigate('/dashboard', { replace: true })
        return null
    }

    function toggle(id) {
        setError('')
        setSelected(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        )
    }

    function handleContinue() {
        if (selected.length === 0) {
            setError('Select at least one transformation path')
            return
        }
        completeOnboarding(selected)
        navigate('/dashboard')
    }

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: 'var(--spacing-xl)',
            position: 'relative', overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute', top: '20%', left: '50%',
                transform: 'translateX(-50%)',
                width: 600, height: 600,
                background: 'var(--gradient-glow)',
                filter: 'blur(120px)', opacity: 0.3,
                pointerEvents: 'none'
            }} />

            <div className="animate-fade-in-up" style={{
                width: '100%', maxWidth: 600, position: 'relative'
            }}>
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    marginBottom: 'var(--spacing-sm)', justifyContent: 'center'
                }}>
                    <Flame size={28} color="var(--accent-primary)" />
                </div>
                <h1 style={{
                    fontSize: 'var(--font-size-3xl)', fontWeight: 800,
                    textAlign: 'center', marginBottom: 'var(--spacing-sm)'
                }}>
                    Choose Your Path
                </h1>
                <p style={{
                    textAlign: 'center', color: 'var(--text-secondary)',
                    marginBottom: 'var(--spacing-2xl)', fontSize: 'var(--font-size-base)'
                }}>
                    Select at least one transformation to begin. You can change these later.
                </p>

                <div className="stagger-children" style={{
                    display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)',
                    marginBottom: 'var(--spacing-xl)'
                }}>
                    {paths.map((p) => {
                        const Icon = p.icon
                        const isSelected = selected.includes(p.id)
                        return (
                            <button
                                key={p.id}
                                onClick={() => toggle(p.id)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                                    padding: 'var(--spacing-md) var(--spacing-lg)',
                                    borderRadius: 'var(--border-radius-lg)',
                                    background: isSelected ? p.gradient : 'var(--gradient-card)',
                                    border: `2px solid ${isSelected ? p.color : 'var(--border-color)'}`,
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-base)',
                                    textAlign: 'left',
                                    color: 'var(--text-primary)',
                                    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                                    boxShadow: isSelected ? `0 0 24px ${p.color}30` : 'none'
                                }}
                            >
                                <div style={{
                                    width: 48, height: 48, borderRadius: 14,
                                    background: `${p.color}20`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0,
                                    transition: 'all var(--transition-base)'
                                }}>
                                    <Icon size={24} color={p.color} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: 'var(--font-size-base)', marginBottom: 2 }}>
                                        {p.label}
                                    </div>
                                    <div style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: 'var(--font-size-sm)',
                                        lineHeight: 1.4
                                    }}>
                                        {p.desc}
                                    </div>
                                </div>
                                <div style={{
                                    width: 28, height: 28, borderRadius: 8,
                                    border: isSelected ? 'none' : '2px solid var(--border-color)',
                                    background: isSelected ? p.color : 'transparent',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0,
                                    transition: 'all var(--transition-fast)'
                                }}>
                                    {isSelected && <Check size={16} color="white" strokeWidth={3} />}
                                </div>
                            </button>
                        )
                    })}
                </div>

                {error && (
                    <div style={{
                        padding: 12, borderRadius: 'var(--border-radius)',
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: 'var(--accent-danger)',
                        fontSize: 'var(--font-size-sm)',
                        display: 'flex', alignItems: 'center', gap: 8,
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <button
                    className="btn btn-primary btn-full btn-lg"
                    onClick={handleContinue}
                >
                    Continue
                    <ArrowRight size={20} />
                </button>

                <p style={{
                    textAlign: 'center', marginTop: 'var(--spacing-md)',
                    color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)'
                }}>
                    {selected.length} path{selected.length !== 1 ? 's' : ''} selected
                </p>
            </div>
        </div>
    )
}
