import { useState } from 'react'
import { useAuth, getDailyQuote } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { BookOpen, Plus, Smile, Meh, Frown, Angry, Heart, Trash2, Calendar, X } from 'lucide-react'

const MOODS = [
    { value: 5, icon: Heart, label: 'Great', color: '#06d6a0' },
    { value: 4, icon: Smile, label: 'Good', color: '#3b82f6' },
    { value: 3, icon: Meh, label: 'Okay', color: '#f59e0b' },
    { value: 2, icon: Frown, label: 'Low', color: '#f97316' },
    { value: 1, icon: Angry, label: 'Rough', color: '#ef4444' },
]

export default function JournalPage() {
    const { user, addJournalEntry, deleteJournalEntry } = useAuth()
    const [showForm, setShowForm] = useState(false)
    const [text, setText] = useState('')
    const [mood, setMood] = useState(3)
    const quote = getDailyQuote()

    const entries = [...(user?.journal || [])].sort((a, b) => b.timestamp - a.timestamp)

    function handleSubmit(e) {
        e.preventDefault()
        if (!text.trim()) return
        addJournalEntry({ text: text.trim(), mood })
        setText('')
        setMood(3)
        setShowForm(false)
    }

    function getMoodIcon(val) {
        const m = MOODS.find(x => x.value === val)
        return m || MOODS[2]
    }

    function formatDate(ts) {
        return new Date(ts).toLocaleDateString('en-US', {
            weekday: 'short', month: 'short', day: 'numeric'
        })
    }

    return (
        <>
            <Navbar />
            <main className="page-enter" style={{
                marginLeft: 'var(--sidebar-width)', padding: 'var(--spacing-2xl)',
                minHeight: '100vh'
            }}>
                <div style={{ maxWidth: 720 }}>
                    {/* Header */}
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        marginBottom: 'var(--spacing-xl)', flexWrap: 'wrap', gap: 'var(--spacing-md)'
                    }}>
                        <div>
                            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <BookOpen size={28} /> Journal
                            </h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Reflect, process, and grow</p>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                            {showForm ? <><X size={18} /> Cancel</> : <><Plus size={18} /> New Entry</>}
                        </button>
                    </div>

                    {/* Daily Quote */}
                    <div className="card" style={{
                        marginBottom: 'var(--spacing-lg)', borderLeft: '3px solid var(--accent-primary)',
                        padding: 'var(--spacing-md) var(--spacing-lg)'
                    }}>
                        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                            "{quote.text}"
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', marginTop: 4 }}>
                            — {quote.author}
                        </p>
                    </div>

                    {/* New Entry Form */}
                    {showForm && (
                        <form onSubmit={handleSubmit} className="card animate-scale-in" style={{
                            marginBottom: 'var(--spacing-lg)'
                        }}>
                            <h3 style={{ fontWeight: 700, marginBottom: 'var(--spacing-md)' }}>
                                How are you feeling today?
                            </h3>

                            {/* Mood Selector */}
                            <div style={{
                                display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)',
                                flexWrap: 'wrap'
                            }}>
                                {MOODS.map(m => {
                                    const Icon = m.icon
                                    const isActive = mood === m.value
                                    return (
                                        <button
                                            key={m.value} type="button"
                                            onClick={() => setMood(m.value)}
                                            style={{
                                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                                                padding: '12px 16px', borderRadius: 'var(--border-radius)',
                                                background: isActive ? `${m.color}20` : 'var(--bg-primary)',
                                                border: `2px solid ${isActive ? m.color : 'var(--border-color)'}`,
                                                color: isActive ? m.color : 'var(--text-muted)',
                                                cursor: 'pointer', transition: 'all var(--transition-fast)',
                                                minWidth: 60
                                            }}
                                        >
                                            <Icon size={24} />
                                            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600 }}>{m.label}</span>
                                        </button>
                                    )
                                })}
                            </div>

                            {/* Text */}
                            <div className="form-group" style={{ marginBottom: 'var(--spacing-md)' }}>
                                <textarea
                                    className="form-input"
                                    placeholder="What's on your mind? How was your day? What are you grateful for?"
                                    value={text}
                                    onChange={e => setText(e.target.value)}
                                    style={{ width: '100%', minHeight: 140 }}
                                />
                            </div>

                            <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
                                Save Entry
                            </button>
                        </form>
                    )}

                    {/* Entries List */}
                    {entries.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-3xl)' }}>
                            <BookOpen size={48} color="var(--text-muted)" style={{ margin: '0 auto 16px', opacity: 0.5 }} />
                            <h3 style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>No entries yet</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                                Start journaling to track your transformation
                            </p>
                        </div>
                    ) : (
                        <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            {entries.map(entry => {
                                const m = getMoodIcon(entry.mood)
                                const MoodIcon = m.icon
                                return (
                                    <div key={entry.id} className="card" style={{ position: 'relative' }}>
                                        <div style={{
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            marginBottom: 'var(--spacing-md)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                                                <div style={{
                                                    width: 36, height: 36, borderRadius: 10,
                                                    background: `${m.color}20`,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                }}>
                                                    <MoodIcon size={20} color={m.color} />
                                                </div>
                                                <div>
                                                    <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>{m.label}</span>
                                                    <div style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                                        <Calendar size={12} /> {formatDate(entry.timestamp)}
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => deleteJournalEntry(entry.id)}
                                                style={{
                                                    background: 'transparent', color: 'var(--text-muted)',
                                                    padding: 6, borderRadius: 8, opacity: 0.5
                                                }}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                                            {entry.text}
                                        </p>
                                    </div>
                                )
                            })}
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
