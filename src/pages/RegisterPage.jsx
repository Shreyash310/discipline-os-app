import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Flame, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react'
import Modal from '../components/Modal'

export default function RegisterPage() {
    const navigate = useNavigate()
    const { register } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [existsModal, setExistsModal] = useState(false)

    function validate() {
        const errs = {}
        if (!email) errs.email = 'Email is required'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address'

        if (!password) errs.password = 'Password is required'
        else if (password.length < 8) errs.password = 'Password must be at least 8 characters'
        else if (!/[A-Z]/.test(password)) errs.password = 'Password must contain 1 uppercase letter'
        else if (!/[0-9]/.test(password)) errs.password = 'Password must contain 1 number'
        else if (!/[^A-Za-z0-9]/.test(password)) errs.password = 'Password must contain 1 symbol'

        if (!confirmPassword) errs.confirmPassword = 'Please confirm your password'
        else if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match'

        return errs
    }

    function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        setErrors(errs)
        if (Object.keys(errs).length > 0) return

        setLoading(true)
        setTimeout(() => {
            const result = register(email, password)
            setLoading(false)
            if (!result.success) {
                if (result.error.includes('already exists')) {
                    setExistsModal(true)
                } else {
                    setErrors({ submit: result.error })
                }
                return
            }
            navigate('/onboarding')
        }, 600)
    }

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 'var(--spacing-lg)',
            position: 'relative', overflow: 'hidden'
        }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute', top: '30%', left: '50%',
                transform: 'translateX(-50%)',
                width: 500, height: 500,
                background: 'var(--gradient-glow)',
                filter: 'blur(120px)', opacity: 0.4,
                pointerEvents: 'none'
            }} />

            <div className="animate-fade-in-up" style={{
                width: '100%', maxWidth: 440,
                position: 'relative'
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
                        Create Account
                    </h1>
                    <p style={{
                        color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)',
                        fontSize: 'var(--font-size-sm)'
                    }}>
                        Begin your transformation today
                    </p>

                    <form onSubmit={handleSubmit} style={{
                        display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)'
                    }}>
                        {/* Email */}
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{
                                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }} />
                                <input
                                    type="email"
                                    className={`form-input ${errors.email ? 'error' : ''}`}
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    style={{ paddingLeft: 42, width: '100%' }}
                                />
                            </div>
                            {errors.email && (
                                <span className="form-error">
                                    <AlertCircle size={14} /> {errors.email}
                                </span>
                            )}
                        </div>

                        {/* Password */}
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{
                                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className={`form-input ${errors.password ? 'error' : ''}`}
                                    placeholder="Min 8 chars, 1 upper, 1 number, 1 symbol"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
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
                            {errors.password && (
                                <span className="form-error">
                                    <AlertCircle size={14} /> {errors.password}
                                </span>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="form-group">
                            <label className="form-label">Confirm Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{
                                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                                    placeholder="Re-enter password"
                                    value={confirmPassword}
                                    onChange={e => setConfirmPassword(e.target.value)}
                                    style={{ paddingLeft: 42, width: '100%' }}
                                />
                            </div>
                            {errors.confirmPassword && (
                                <span className="form-error">
                                    <AlertCircle size={14} /> {errors.confirmPassword}
                                </span>
                            )}
                        </div>

                        {errors.submit && (
                            <div style={{
                                padding: 12, borderRadius: 'var(--border-radius)',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                color: 'var(--accent-danger)',
                                fontSize: 'var(--font-size-sm)',
                                display: 'flex', alignItems: 'center', gap: 8
                            }}>
                                <AlertCircle size={16} /> {errors.submit}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                            style={{ marginTop: 'var(--spacing-sm)' }}
                        >
                            {loading ? (
                                <div className="skeleton" style={{ width: 20, height: 20, borderRadius: '50%' }} />
                            ) : (
                                <>Create Account <ArrowRight size={18} /></>
                            )}
                        </button>
                    </form>

                    <p style={{
                        textAlign: 'center', marginTop: 'var(--spacing-lg)',
                        color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)'
                    }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ fontWeight: 600 }}>Login</Link>
                    </p>
                </div>
            </div>

            {/* Account Exists Modal */}
            <Modal
                isOpen={existsModal}
                onClose={() => setExistsModal(false)}
                title="Account Already Exists"
                actions={
                    <>
                        <button className="btn btn-secondary btn-sm" onClick={() => setExistsModal(false)}>Cancel</button>
                        <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>Go to Login</button>
                    </>
                }
            >
                <p>An account with this email already exists. Would you like to log in instead?</p>
            </Modal>
        </div>
    )
}
