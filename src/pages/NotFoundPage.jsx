import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Flame, Home, LayoutDashboard } from 'lucide-react'

export default function NotFoundPage() {
    const navigate = useNavigate()
    const { isAuthenticated } = useAuth()

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', textAlign: 'center',
            padding: 'var(--spacing-xl)',
            position: 'relative', overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute', top: '40%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 400, height: 400,
                background: 'var(--gradient-glow)',
                filter: 'blur(120px)', opacity: 0.3,
                pointerEvents: 'none'
            }} />

            <div className="animate-fade-in-up" style={{ position: 'relative' }}>
                <div style={{
                    fontSize: '8rem', fontWeight: 900, lineHeight: 1,
                    background: 'var(--gradient-hero)',
                    backgroundClip: 'text', WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: 'var(--spacing-md)'
                }}>
                    404
                </div>
                <h1 style={{
                    fontSize: 'var(--font-size-3xl)', fontWeight: 800,
                    marginBottom: 'var(--spacing-sm)'
                }}>
                    Stay Disciplined.
                </h1>
                <p style={{
                    color: 'var(--text-secondary)', fontSize: 'var(--font-size-lg)',
                    marginBottom: 'var(--spacing-2xl)'
                }}>
                    Page Not Found. But your goals are still within reach.
                </p>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
                    {isAuthenticated ? (
                        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                            <LayoutDashboard size={18} /> Go to Dashboard
                        </button>
                    ) : (
                        <button className="btn btn-primary" onClick={() => navigate('/')}>
                            <Home size={18} /> Go Home
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
