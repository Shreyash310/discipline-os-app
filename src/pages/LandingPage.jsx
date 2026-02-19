import { useNavigate } from 'react-router-dom'
import { Flame, Shield, Clock, BarChart3, Zap, Target, ArrowRight, Star, CheckCircle } from 'lucide-react'

const features = [
    {
        icon: Shield,
        title: 'Break Addictions',
        desc: 'Quit porn, smoking, and social media with proven streak-based accountability.',
        color: '#7c3aed'
    },
    {
        icon: Clock,
        title: 'Deep Work Timer',
        desc: 'Distraction-free focus sessions from 25 to 120 minutes. Build real focus.',
        color: '#3b82f6'
    },
    {
        icon: BarChart3,
        title: 'Track Progress',
        desc: 'Visual dashboards, streak counters, and weekly stats to fuel your motivation.',
        color: '#06d6a0'
    },
    {
        icon: Zap,
        title: 'Daily Check-ins',
        desc: 'One click each day. Build the habit loop that rewires your brain.',
        color: '#f59e0b'
    },
    {
        icon: Target,
        title: 'Multiple Paths',
        desc: 'Choose your battles — tackle one or all five transformation pillars.',
        color: '#ec4899'
    },
    {
        icon: Flame,
        title: 'Streak System',
        desc: 'Never break the chain. Your streak is your scoreboard for discipline.',
        color: '#ef4444'
    }
]

const testimonials = [
    {
        name: 'Alex R.',
        text: '"42 days clean. DisciplineOS made me finally take control. The streak system is addictive — in the best way."',
        streak: 42
    },
    {
        name: 'Priya M.',
        text: '"I deleted Instagram and replaced doom scrolling with deep work. 3 hours of focus daily now. Life changing."',
        streak: 28
    },
    {
        name: 'James K.',
        text: '"I quit smoking using the daily check-in. Seeing my streak grow was more powerful than any patch."',
        streak: 67
    }
]

export default function LandingPage() {
    const navigate = useNavigate()

    return (
        <div style={{ minHeight: '100vh' }}>
            {/* Navbar */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 32px',
                background: 'rgba(6, 9, 24, 0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border-color)',
                zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: 'var(--gradient-accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Flame size={20} color="white" />
                    </div>
                    <span style={{
                        fontWeight: 800, fontSize: '1.1rem',
                        background: 'var(--gradient-hero)',
                        backgroundClip: 'text', WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        DisciplineOS
                    </span>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={() => navigate('/register')}
                    >
                        Start Free
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{
                minHeight: '100vh',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                textAlign: 'center',
                padding: '120px 24px 80px',
                position: 'relative', overflow: 'hidden'
            }}>
                {/* Background glow */}
                <div style={{
                    position: 'absolute', top: '20%', left: '50%',
                    transform: 'translateX(-50%)',
                    width: 600, height: 600,
                    background: 'var(--gradient-glow)',
                    filter: 'blur(100px)', opacity: 0.6,
                    pointerEvents: 'none'
                }} />

                <div className="animate-fade-in-up" style={{ position: 'relative', maxWidth: 800 }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '8px 16px', borderRadius: 50,
                        background: 'rgba(124, 58, 237, 0.15)',
                        border: '1px solid rgba(124, 58, 237, 0.3)',
                        color: 'var(--accent-primary)',
                        fontSize: 'var(--font-size-sm)', fontWeight: 600,
                        marginBottom: 'var(--spacing-xl)'
                    }}>
                        <Flame size={16} />
                        Your Operating System for Discipline
                    </div>

                    <h1 style={{
                        fontSize: 'var(--font-size-6xl)', fontWeight: 900,
                        lineHeight: 1.1, marginBottom: 'var(--spacing-lg)',
                        background: 'var(--gradient-hero)',
                        backgroundSize: '200% 200%',
                        animation: 'gradientShift 4s ease infinite',
                        backgroundClip: 'text', WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Break Bad Habits.<br />Build Unshakable Discipline.
                    </h1>

                    <p style={{
                        fontSize: 'var(--font-size-xl)',
                        color: 'var(--text-secondary)',
                        maxWidth: 600, margin: '0 auto var(--spacing-2xl)',
                        lineHeight: 1.7
                    }}>
                        Quit porn. Quit smoking. Stop doom-scrolling. Focus deeper.
                        Track your streaks and transform your life — one day at a time.
                    </p>

                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => navigate('/register')}
                        style={{ fontSize: 'var(--font-size-lg)' }}
                    >
                        Start Transformation
                        <ArrowRight size={20} />
                    </button>

                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        gap: 'var(--spacing-xl)', marginTop: 'var(--spacing-2xl)',
                        color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)'
                    }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <CheckCircle size={16} color="var(--accent-secondary)" /> Free forever
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <CheckCircle size={16} color="var(--accent-secondary)" /> No credit card
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <CheckCircle size={16} color="var(--accent-secondary)" /> 5 transformation paths
                        </span>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{
                padding: '80px 24px',
                maxWidth: 'var(--max-content-width)',
                margin: '0 auto'
            }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-3xl)' }}>
                    <h2 style={{
                        fontSize: 'var(--font-size-4xl)', fontWeight: 800,
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Everything You Need to <span style={{ color: 'var(--accent-primary)' }}>Level Up</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-lg)', maxWidth: 500, margin: '0 auto' }}>
                        Built for people serious about changing their lives. No fluff, no distractions.
                    </p>
                </div>

                <div className="stagger-children" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: 'var(--spacing-lg)'
                }}>
                    {features.map((f, i) => {
                        const Icon = f.icon
                        return (
                            <div key={i} className="card" style={{ cursor: 'default' }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: 12,
                                    background: `${f.color}20`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 'var(--spacing-md)'
                                }}>
                                    <Icon size={24} color={f.color} />
                                </div>
                                <h3 style={{
                                    fontSize: 'var(--font-size-lg)', fontWeight: 700,
                                    marginBottom: 'var(--spacing-sm)'
                                }}>
                                    {f.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                    {f.desc}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Testimonials */}
            <section style={{
                padding: '80px 24px',
                background: 'var(--bg-secondary)'
            }}>
                <div style={{ maxWidth: 'var(--max-content-width)', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-3xl)' }}>
                        <h2 style={{
                            fontSize: 'var(--font-size-4xl)', fontWeight: 800,
                            marginBottom: 'var(--spacing-md)'
                        }}>
                            Real People. <span style={{ color: 'var(--accent-secondary)' }}>Real Streaks.</span>
                        </h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 'var(--spacing-lg)'
                    }}>
                        {testimonials.map((t, i) => (
                            <div key={i} className="card" style={{ position: 'relative' }}>
                                <div style={{
                                    display: 'flex', gap: 4, marginBottom: 'var(--spacing-md)'
                                }}>
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} fill="#f59e0b" color="#f59e0b" />
                                    ))}
                                </div>
                                <p style={{
                                    color: 'var(--text-secondary)', lineHeight: 1.7,
                                    marginBottom: 'var(--spacing-md)', fontStyle: 'italic'
                                }}>
                                    {t.text}
                                </p>
                                <div style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                                }}>
                                    <span style={{ fontWeight: 600 }}>{t.name}</span>
                                    <span style={{
                                        display: 'flex', alignItems: 'center', gap: 4,
                                        color: 'var(--accent-secondary)', fontWeight: 700,
                                        fontSize: 'var(--font-size-sm)'
                                    }}>
                                        <Flame size={14} /> {t.streak} day streak
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                padding: '100px 24px', textAlign: 'center',
                position: 'relative'
            }}>
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 500, height: 500,
                    background: 'var(--gradient-glow)',
                    filter: 'blur(120px)', opacity: 0.4,
                    pointerEvents: 'none'
                }} />
                <div style={{ position: 'relative' }}>
                    <h2 style={{
                        fontSize: 'var(--font-size-4xl)', fontWeight: 800,
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Day 1 Starts <span style={{ color: 'var(--accent-primary)' }}>Now</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-secondary)', fontSize: 'var(--font-size-lg)',
                        marginBottom: 'var(--spacing-xl)', maxWidth: 500, margin: '0 auto var(--spacing-xl)'
                    }}>
                        Every great transformation begins with a single decision.
                    </p>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => navigate('/register')}
                    >
                        Start Transformation
                        <ArrowRight size={20} />
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                padding: '32px 24px', textAlign: 'center',
                borderTop: '1px solid var(--border-color)',
                color: 'var(--text-muted)',
                fontSize: 'var(--font-size-sm)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
                    <Flame size={16} color="var(--accent-primary)" />
                    <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>DisciplineOS</span>
                </div>
                © {new Date().getFullYear()} DisciplineOS. Build discipline. Transform your life.
            </footer>
        </div>
    )
}
