import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth, getDailyQuote, BADGE_DEFS, DEFAULT_ROUTINE } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Confetti from '../components/Confetti'
import WeeklyChart from '../components/WeeklyChart'
import Modal from '../components/Modal'
import {
    Flame, CheckCircle, Timer, TrendingUp, Calendar, Zap, Trophy,
    ArrowRight, ShieldAlert, BookOpen, Target, Award, Sun, CheckSquare, Square
} from 'lucide-react'

export default function DashboardPage() {
    const { user, checkIn, isCheckedInToday, getTodayFocusMinutes, getWeeklyData,
        addGoal, completeGoal, deleteGoal, toggleRoutineItem, getRoutineStatus, refreshBadges } = useAuth()
    const [confetti, setConfetti] = useState(false)
    const [resetModal, setResetModal] = useState(false)
    const [justCheckedIn, setJustCheckedIn] = useState(false)
    const [showGoalForm, setShowGoalForm] = useState(false)
    const [goalTitle, setGoalTitle] = useState('')
    const [goalDays, setGoalDays] = useState(30)
    const weeklyData = getWeeklyData()
    const todayFocus = getTodayFocusMinutes()
    const totalCheckins = Object.keys(user?.checkins || {}).length
    const isNewUser = totalCheckins === 0 && !isCheckedInToday
    const quote = getDailyQuote()
    const routineStatus = getRoutineStatus()

    // Recent badges
    const earnedBadges = (user?.badges || []).map(id => BADGE_DEFS.find(b => b.id === id)).filter(Boolean)
    const activeGoals = (user?.goals || []).filter(g => !g.completed)
    const routineItems = DEFAULT_ROUTINE.filter(r => (user?.routineItems || []).includes(r.id))

    function handleCheckIn() {
        const result = checkIn()
        if (result.success) {
            setConfetti(true)
            setJustCheckedIn(true)
            if (result.wasReset) setTimeout(() => setResetModal(true), 800)
            setTimeout(() => setConfetti(false), 3000)
        }
    }

    function handleAddGoal(e) {
        e.preventDefault()
        if (!goalTitle.trim()) return
        addGoal({ title: goalTitle, targetDays: goalDays })
        setGoalTitle('')
        setGoalDays(30)
        setShowGoalForm(false)
    }

    return (
        <>
            <Navbar />
            <Confetti active={confetti} />

            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)',
                padding: 'var(--spacing-2xl)',
                minHeight: '100vh'
            }}>
                <div style={{ maxWidth: 900 }}>
                    {/* Header */}
                    <div style={{
                        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                        marginBottom: 'var(--spacing-xl)', flexWrap: 'wrap', gap: 'var(--spacing-md)'
                    }}>
                        <div>
                            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-xs)' }}>
                                {isNewUser ? 'Day 1. Let\'s Build Discipline.' : `Welcome Back 🔥`}
                            </h1>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                {isNewUser ? 'Your transformation starts with a single check-in.' : 'Keep pushing. Every day counts.'}
                            </p>
                        </div>
                        <Link to="/emergency" className="btn btn-danger btn-sm" style={{ animation: 'pulse 2s ease-in-out infinite' }}>
                            <ShieldAlert size={16} /> Urge SOS
                        </Link>
                    </div>

                    {/* Daily Quote */}
                    <div className="card" style={{
                        marginBottom: 'var(--spacing-lg)',
                        borderLeft: '3px solid var(--accent-primary)',
                        padding: 'var(--spacing-md) var(--spacing-lg)'
                    }}>
                        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                            "{quote.text}" <span style={{ color: 'var(--text-muted)' }}>— {quote.author}</span>
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="stagger-children" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
                        gap: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-xl)'
                    }}>
                        {[
                            { icon: Flame, label: 'Day Streak', value: user?.streak || 0, color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
                            { icon: Timer, label: 'Focus Today', value: `${todayFocus}m`, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
                            { icon: Trophy, label: 'Check-ins', value: totalCheckins, color: '#06d6a0', bg: 'rgba(6,214,160,0.1)' },
                            { icon: Award, label: 'Badges', value: `${earnedBadges.length}/${BADGE_DEFS.length}`, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
                            { icon: Zap, label: 'Paths', value: user?.paths?.length || 0, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
                        ].map((s, i) => {
                            const Icon = s.icon
                            return (
                                <div key={i} className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden', padding: 'var(--spacing-lg)' }}>
                                    <div style={{ position: 'absolute', top: -20, right: -20, width: 70, height: 70, background: s.bg, borderRadius: '50%' }} />
                                    <Icon size={24} color={s.color} style={{ marginBottom: 6 }} />
                                    <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 900, color: s.color, lineHeight: 1 }}>
                                        {s.value}
                                    </div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-xs)', marginTop: 4 }}>
                                        {s.label}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Main 2-col Grid */}
                    <div style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr',
                        gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)'
                    }}>
                        {/* Check-in */}
                        <div className="card" style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center',
                            justifyContent: 'center', textAlign: 'center', minHeight: 240
                        }}>
                            {isCheckedInToday || justCheckedIn ? (
                                <div className="animate-bounce-in">
                                    <div style={{
                                        width: 64, height: 64, borderRadius: '50%',
                                        background: 'rgba(6, 214, 160, 0.15)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        marginBottom: 'var(--spacing-md)',
                                        boxShadow: 'var(--shadow-glow-success)'
                                    }}>
                                        <CheckCircle size={32} color="var(--accent-secondary)" />
                                    </div>
                                    <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, marginBottom: 4 }}>
                                        Today Complete ✅
                                    </h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                                        Come back tomorrow!
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div style={{
                                        width: 64, height: 64, borderRadius: '50%',
                                        background: 'rgba(124, 58, 237, 0.15)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        marginBottom: 'var(--spacing-md)',
                                        animation: 'pulse 2s ease-in-out infinite'
                                    }}>
                                        <Calendar size={28} color="var(--accent-primary)" />
                                    </div>
                                    <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, marginBottom: 4 }}>
                                        Daily Check-in
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--spacing-md)' }}>
                                        Extend your streak
                                    </p>
                                    <button className="btn btn-primary" onClick={handleCheckIn}
                                        style={{ animation: 'glow 2s ease-in-out infinite' }}>
                                        <CheckCircle size={18} /> Mark Complete
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Weekly Activity */}
                        <div className="card">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-lg)' }}>
                                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700 }}>
                                    <TrendingUp size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                                    Weekly Activity
                                </h3>
                                <Link to="/progress" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--accent-primary)' }}>View All →</Link>
                            </div>
                            <WeeklyChart data={weeklyData} />
                            <div style={{ display: 'flex', gap: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-secondary)' }} /> Check-in
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--accent-tertiary)' }} /> Focus
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Row: Morning Routine + Goals */}
                    <div style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr',
                        gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)'
                    }}>
                        {/* Morning Routine */}
                        <div className="card">
                            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                <Sun size={18} color="var(--accent-warning)" /> Morning Routine
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {routineItems.map(item => {
                                    const done = !!routineStatus[item.id]
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => toggleRoutineItem(item.id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 10,
                                                padding: '8px 10px', borderRadius: 8,
                                                background: done ? 'rgba(6, 214, 160, 0.08)' : 'transparent',
                                                border: 'none', cursor: 'pointer',
                                                color: done ? 'var(--text-secondary)' : 'var(--text-primary)',
                                                textDecoration: done ? 'line-through' : 'none',
                                                fontSize: 'var(--font-size-sm)', textAlign: 'left',
                                                transition: 'all var(--transition-fast)'
                                            }}
                                        >
                                            {done ? <CheckSquare size={16} color="var(--accent-secondary)" /> : <Square size={16} color="var(--text-muted)" />}
                                            <span>{item.emoji} {item.label}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Goals */}
                        <div className="card">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <Target size={18} color="var(--accent-primary)" /> Goals
                                </h3>
                                <button onClick={() => setShowGoalForm(!showGoalForm)}
                                    style={{ background: 'transparent', color: 'var(--accent-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 600, cursor: 'pointer' }}>
                                    {showGoalForm ? 'Cancel' : '+ Add'}
                                </button>
                            </div>

                            {showGoalForm && (
                                <form onSubmit={handleAddGoal} style={{ marginBottom: 'var(--spacing-md)' }}>
                                    <input className="form-input" placeholder="Goal title" value={goalTitle}
                                        onChange={e => setGoalTitle(e.target.value)}
                                        style={{ width: '100%', marginBottom: 8, padding: '8px 12px', fontSize: 'var(--font-size-sm)' }} />
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <select className="form-input" value={goalDays} onChange={e => setGoalDays(Number(e.target.value))}
                                            style={{ flex: 1, padding: '8px 12px', fontSize: 'var(--font-size-sm)' }}>
                                            <option value={7}>7 days</option>
                                            <option value={14}>14 days</option>
                                            <option value={30}>30 days</option>
                                            <option value={60}>60 days</option>
                                            <option value={90}>90 days</option>
                                        </select>
                                        <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '8px 16px' }}>Add</button>
                                    </div>
                                </form>
                            )}

                            {activeGoals.length === 0 && !showGoalForm ? (
                                <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', textAlign: 'center', padding: 'var(--spacing-md)' }}>
                                    No active goals yet
                                </p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {activeGoals.map(goal => {
                                        const daysPassed = Math.floor((Date.now() - new Date(goal.startDate).getTime()) / 86400000)
                                        const progress = Math.min(100, Math.round((daysPassed / goal.targetDays) * 100))
                                        return (
                                            <div key={goal.id} style={{
                                                padding: '10px 12px', borderRadius: 8,
                                                background: 'var(--bg-primary)', fontSize: 'var(--font-size-sm)'
                                            }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                                    <span style={{ fontWeight: 600 }}>{goal.title}</span>
                                                    <div style={{ display: 'flex', gap: 4 }}>
                                                        {progress >= 100 && (
                                                            <button onClick={() => completeGoal(goal.id)}
                                                                style={{ background: 'transparent', color: 'var(--accent-secondary)', fontSize: 'var(--font-size-xs)', fontWeight: 700, cursor: 'pointer' }}>
                                                                Complete ✓
                                                            </button>
                                                        )}
                                                        <button onClick={() => deleteGoal(goal.id)}
                                                            style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)', cursor: 'pointer' }}>
                                                            ✕
                                                        </button>
                                                    </div>
                                                </div>
                                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginBottom: 4 }}>
                                                    Day {daysPassed} of {goal.targetDays}
                                                </div>
                                                <div style={{ height: 4, borderRadius: 2, background: 'var(--bg-card)' }}>
                                                    <div style={{
                                                        height: '100%', borderRadius: 2, width: `${progress}%`,
                                                        background: progress >= 100 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                                                        transition: 'width var(--transition-base)'
                                                    }} />
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Badges Preview */}
                    {earnedBadges.length > 0 && (
                        <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <Award size={18} color="var(--accent-primary)" /> Recent Badges
                                </h3>
                                <Link to="/progress" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--accent-primary)' }}>View All →</Link>
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                                {earnedBadges.slice(-5).map(badge => (
                                    <div key={badge.id} style={{
                                        padding: '8px 14px', borderRadius: 10,
                                        background: 'rgba(124, 58, 237, 0.1)',
                                        border: '1px solid rgba(124, 58, 237, 0.2)',
                                        display: 'flex', alignItems: 'center', gap: 6,
                                        fontSize: 'var(--font-size-sm)'
                                    }}>
                                        <span>{badge.icon}</span>
                                        <span style={{ fontWeight: 600 }}>{badge.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quick Actions Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                        <Link to="/focus" className="card" style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                            textDecoration: 'none', color: 'var(--text-primary)', cursor: 'pointer'
                        }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: 12,
                                background: 'rgba(59, 130, 246, 0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                <Timer size={22} color="var(--accent-tertiary)" />
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: 'var(--font-size-sm)' }}>Start Deep Work</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Focus session</div>
                            </div>
                            <ArrowRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                        </Link>

                        <Link to="/journal" className="card" style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                            textDecoration: 'none', color: 'var(--text-primary)', cursor: 'pointer'
                        }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: 12,
                                background: 'rgba(6, 214, 160, 0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                <BookOpen size={22} color="var(--accent-secondary)" />
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: 'var(--font-size-sm)' }}>Write Journal</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Reflect & grow</div>
                            </div>
                            <ArrowRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                        </Link>
                    </div>
                </div>
            </main>

            {/* Streak Reset Modal */}
            <Modal isOpen={resetModal} onClose={() => setResetModal(false)} title="Streak Reset"
                actions={<button className="btn btn-primary btn-sm" onClick={() => setResetModal(false)}>Start Again Strong 💪</button>}>
                <p style={{ fontSize: 'var(--font-size-base)', lineHeight: 1.7 }}>
                    Your streak was reset because you missed a day. No worries — every champion falls. What matters is getting back up.
                </p>
            </Modal>

            <style>{`
        @media (max-width: 768px) {
          main { margin-left: 0 !important; padding: var(--spacing-lg) var(--spacing-md) !important;
            padding-top: calc(var(--navbar-height) + var(--spacing-md)) !important;
            padding-bottom: calc(var(--bottom-nav-height) + var(--spacing-md)) !important; }
        }
        @media (max-width: 900px) {
          main > div > div:nth-child(4),
          main > div > div:nth-child(5) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </>
    )
}
