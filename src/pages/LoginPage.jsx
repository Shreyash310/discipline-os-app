import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Flame, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, ShieldAlert } from 'lucide-react'

export default function LoginPage() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [locked, setLocked] = useState(false)
    const [loading, setLoading] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        if (!email || !password) {
            setError('Please fill in all fields')
            return
        }

        setLoading(true)
        setTimeout(() => {
            const result = login(email, password)
            setLoading(false)
            if (!result.success) {
                setError(result.error)
                if (result.locked) setLocked(true)
                return
            }
            navigate('/dashboard')
        }, 500)
    }

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 'var(--spacing-lg)',
            position: 'relative', overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute', top: '30%', left: '50%',
                transform: 'translateX(-50%)',
                width: 500, height: 500,
                background: 'var(--gradient-glow)',
                filter: 'blur(120px)', opacity: 0.4,
                pointerEvents: 'none'
            }} />

            <div className="animate-fade-in-up" style={{
                width: '100%', maxWidth: 440, position: 'relative'
            }}>
                {/* Logo */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    marginBottom: 'var(--spacing-2xl)', justifyContent: 'center'
                }}>
                    <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: 'var(--gradient-accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Flame size={24} color="white" />
                    </div>
                    <span style={{
                        fontWeight: 800, fontSize: 'var(--font-size-xl)',
                        background: 'var(--gradient-hero)',
                        backgroundClip: 'text', WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        DisciplineOS
                    </span>
                </div>

                <div className="card" style={{ padding: 'var(--spacing-xl) var(--spacing-xl) var(--spacing-lg)' }}>
                    <h1 style={{
                        fontSize: 'var(--font-size-2xl)', fontWeight: 800,
                        marginBottom: 4
                    }}>
                        Welcome Back
                    </h1>
                    <p style={{
                        color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)',
                        fontSize: 'var(--font-size-sm)'
                    }}>
                        Continue your transformation
                    </p>

                    {locked && (
                        <div style={{
                            padding: 16, borderRadius: 'var(--border-radius)',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            marginBottom: 'var(--spacing-md)',
                            display: 'flex', alignItems: 'flex-start', gap: 12
                        }}>
                            <ShieldAlert size={20} color="var(--accent-danger)" style={{ flexShrink: 0, marginTop: 2 }} />
                            <div>
                                <p style={{ fontWeight: 600, color: 'var(--accent-danger)', marginBottom: 4 }}>Account Locked</p>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                                    Too many failed attempts. Please try again in 15 minutes.
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{
                        display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)'
                    }}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{
                                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }} />
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => { setEmail(e.target.value); setError('') }}
                                    disabled={locked}
                                    style={{ paddingLeft: 42, width: '100%' }}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{
                                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-input"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError('') }}
                                    disabled={locked}
                                    style={{ paddingLeft: 42, paddingRight: 42, width: '100%' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                                        background: 'transparent', color: 'var(--text-muted)', padding: 4
                                    }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {error && !locked && (
                            <div style={{
                                padding: 12, borderRadius: 'var(--border-radius)',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                color: 'var(--accent-danger)',
                                fontSize: 'var(--font-size-sm)',
                                display: 'flex', alignItems: 'center', gap: 8
                            }}>
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading || locked}
                            style={{ marginTop: 'var(--spacing-sm)' }}
                        >
                            {loading ? (
                                <div className="skeleton" style={{ width: 20, height: 20, borderRadius: '50%' }} />
                            ) : (
                                <>Login <ArrowRight size={18} /></>
                            )}
                        </button>
                    </form>

                    <p style={{
                        textAlign: 'center', marginTop: 'var(--spacing-lg)',
                        color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)'
                    }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ fontWeight: 600 }}>Register</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
