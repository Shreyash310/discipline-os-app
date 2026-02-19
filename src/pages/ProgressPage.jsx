import { useAuth, BADGE_DEFS } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { BarChart3, Flame, Calendar, Clock, TrendingUp, Award, Target } from 'lucide-react'

export default function ProgressPage() {
    const { user, getWeeklyReport } = useAuth()
    const report = getWeeklyReport()
    const checkins = user?.checkins || {}
    const totalDays = Object.keys(checkins).length
    const earnedBadges = user?.badges || []
    const relapses = user?.relapses || []

    // Calendar heatmap - last 12 weeks
    function getHeatmapData() {
        const weeks = []
        const today = new Date()
        // Start from 12 weeks ago, aligned to Sunday
        const start = new Date(today)
        start.setDate(start.getDate() - (12 * 7) - start.getDay())

        for (let w = 0; w < 13; w++) {
            const week = []
            for (let d = 0; d < 7; d++) {
                const date = new Date(start)
                date.setDate(date.getDate() + (w * 7) + d)
                const dateStr = date.toISOString().split('T')[0]
                const isToday = dateStr === today.toISOString().split('T')[0]
                const isFuture = date > today
                week.push({
                    date: dateStr, checkedIn: !!checkins[dateStr],
                    isToday, isFuture,
                    focusMinutes: (user?.focusSessions || [])
                        .filter(s => s.date === dateStr)
                        .reduce((sum, s) => sum + s.duration, 0)
                })
            }
            weeks.push(week)
        }
        return weeks
    }

    const heatmap = getHeatmapData()
    const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

    function getCellColor(cell) {
        if (cell.isFuture) return 'transparent'
        if (cell.checkedIn && cell.focusMinutes > 30) return '#06d6a0'
        if (cell.checkedIn) return '#7c3aed'
        if (cell.focusMinutes > 0) return '#3b82f680'
        return 'var(--bg-elevated)'
    }

    // Mood trend from journal
    const moodData = (user?.journal || []).slice(-14).map(j => j.mood)

    return (
        <>
            <Navbar />
            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)', padding: 'var(--spacing-2xl)',
                minHeight: '100vh'
            }}>
                <div style={{ maxWidth: 900 }}>
                    <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, marginBottom: 'var(--spacing-xs)', display: 'flex', alignItems: 'center', gap: 10 }}>
                        <BarChart3 size={28} /> Progress
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-2xl)' }}>
                        Your transformation at a glance
                    </p>

                    {/* Stats Row */}
                    <div className="stagger-children" style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)'
                    }}>
                        {[
                            { icon: Flame, label: 'Current Streak', value: user?.streak || 0, color: '#7c3aed', suffix: ' days' },
                            { icon: TrendingUp, label: 'Best Streak', value: user?.bestStreak || 0, color: '#06d6a0', suffix: ' days' },
                            { icon: Calendar, label: 'Total Check-ins', value: totalDays, color: '#3b82f6', suffix: '' },
                            { icon: Clock, label: 'Total Focus', value: Math.round((user?.totalFocusMinutes || 0) / 60 * 10) / 10, color: '#f59e0b', suffix: ' hrs' },
                            { icon: Target, label: 'Goals', value: (user?.goals || []).filter(g => g.completed).length, color: '#ec4899', suffix: ` / ${(user?.goals || []).length}` },
                            { icon: Award, label: 'Badges', value: earnedBadges.length, color: '#8b5cf6', suffix: ` / ${BADGE_DEFS.length}` },
                        ].map((s, i) => {
                            const Icon = s.icon
                            return (
                                <div key={i} className="card" style={{ textAlign: 'center', padding: 'var(--spacing-lg)' }}>
                                    <Icon size={22} color={s.color} style={{ marginBottom: 6 }} />
                                    <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 900, color: s.color }}>
                                        {s.value}{s.suffix}
                                    </div>
                                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: 2 }}>
                                        {s.label}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Calendar Heatmap */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Calendar size={18} color="var(--accent-primary)" /> Activity Heatmap
                        </h3>
                        <div style={{ overflowX: 'auto' }}>
                            <div style={{ display: 'flex', gap: 3, minWidth: 'fit-content' }}>
                                {/* Day labels */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginRight: 4 }}>
                                    {dayLabels.map((d, i) => (
                                        <div key={i} style={{
                                            width: 14, height: 14, fontSize: 9, color: 'var(--text-muted)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>{i % 2 === 1 ? d : ''}</div>
                                    ))}
                                </div>
                                {/* Weeks */}
                                {heatmap.map((week, wi) => (
                                    <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                        {week.map((cell, di) => (
                                            <div
                                                key={di}
                                                title={`${cell.date}${cell.checkedIn ? ' ✓' : ''}${cell.focusMinutes ? ` | ${cell.focusMinutes}m focus` : ''}`}
                                                style={{
                                                    width: 14, height: 14,
                                                    borderRadius: 3,
                                                    background: getCellColor(cell),
                                                    border: cell.isToday ? '2px solid var(--accent-primary)' : 'none',
                                                    opacity: cell.isFuture ? 0.1 : 1,
                                                    transition: 'all var(--transition-fast)'
                                                }}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{
                            display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-md)',
                            fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', flexWrap: 'wrap'
                        }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--bg-elevated)' }} /> None
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <div style={{ width: 10, height: 10, borderRadius: 2, background: '#3b82f680' }} /> Focus Only
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <div style={{ width: 10, height: 10, borderRadius: 2, background: '#7c3aed' }} /> Checked In
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <div style={{ width: 10, height: 10, borderRadius: 2, background: '#06d6a0' }} /> Check-in + Focus
                            </span>
                        </div>
                    </div>

                    {/* Weekly Report */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <TrendingUp size={18} color="var(--accent-primary)" /> Weekly Report
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'var(--spacing-md)' }}>
                            <div style={{
                                padding: 'var(--spacing-md)', background: 'var(--bg-primary)',
                                borderRadius: 'var(--border-radius)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{report.daysChecked}/7</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Days Checked In</div>
                            </div>
                            <div style={{
                                padding: 'var(--spacing-md)', background: 'var(--bg-primary)',
                                borderRadius: 'var(--border-radius)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{report.totalFocus}m</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Total Focus</div>
                            </div>
                            <div style={{
                                padding: 'var(--spacing-md)', background: 'var(--bg-primary)',
                                borderRadius: 'var(--border-radius)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{report.avgFocus}m</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Avg Daily Focus</div>
                            </div>
                            <div style={{
                                padding: 'var(--spacing-md)', background: 'var(--bg-primary)',
                                borderRadius: 'var(--border-radius)', textAlign: 'center'
                            }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{report.journalThisWeek}</div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Journal Entries</div>
                            </div>
                        </div>
                    </div>

                    {/* Badges */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Award size={18} color="var(--accent-primary)" /> Achievements
                        </h3>
                        <div style={{
                            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                            gap: 'var(--spacing-sm)'
                        }}>
                            {BADGE_DEFS.map(badge => {
                                const earned = earnedBadges.includes(badge.id)
                                return (
                                    <div key={badge.id} style={{
                                        padding: 'var(--spacing-md)', borderRadius: 'var(--border-radius)',
                                        background: earned ? 'rgba(124, 58, 237, 0.1)' : 'var(--bg-primary)',
                                        border: `1px solid ${earned ? 'rgba(124, 58, 237, 0.3)' : 'var(--border-color)'}`,
                                        textAlign: 'center', opacity: earned ? 1 : 0.4,
                                        transition: 'all var(--transition-base)'
                                    }}>
                                        <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{badge.icon}</div>
                                        <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: 2 }}>{badge.name}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{badge.desc}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Mood Trend */}
                    {moodData.length > 0 && (
                        <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-lg)' }}>Mood Trend</h3>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80 }}>
                                {moodData.map((val, i) => (
                                    <div key={i} style={{
                                        flex: 1, maxWidth: 24,
                                        height: `${(val / 5) * 100}%`,
                                        borderRadius: '4px 4px 0 0',
                                        background: val >= 4 ? '#06d6a0' : val >= 3 ? '#f59e0b' : '#ef4444',
                                        transition: 'all var(--transition-base)'
                                    }} title={`Mood: ${val}/5`} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Relapse History */}
                    {relapses.length > 0 && (
                        <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-md)', color: 'var(--accent-danger)' }}>
                                Relapse Insights
                            </h3>
                            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                                <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                    Total relapses: <strong>{relapses.length}</strong>
                                </p>
                                {/* Reason frequency */}
                                {(() => {
                                    const reasons = {}
                                    relapses.forEach(r => { reasons[r.reason] = (reasons[r.reason] || 0) + 1 })
                                    return (
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                            {Object.entries(reasons).sort((a, b) => b[1] - a[1]).map(([reason, count]) => (
                                                <span key={reason} style={{
                                                    padding: '4px 10px', borderRadius: 6,
                                                    background: 'rgba(239, 68, 68, 0.1)',
                                                    fontSize: 'var(--font-size-xs)'
                                                }}>
                                                    {reason}: {count}x
                                                </span>
                                            ))}
                                        </div>
                                    )
                                })()}
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <style>{`
        @media (max-width: 768px) {
          main { margin-left: 0 !important; padding: var(--spacing-lg) var(--spacing-md) !important;
            padding-top: calc(var(--navbar-height) + var(--spacing-md)) !important;
            padding-bottom: calc(var(--bottom-nav-height) + var(--spacing-md)) !important; }
        }
      `}</style>
        </>
    )
}
