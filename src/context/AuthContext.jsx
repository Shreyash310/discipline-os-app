import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}

function getStoredUsers() {
    try { return JSON.parse(localStorage.getItem('disciplineos_users') || '[]') }
    catch { return [] }
}
function setStoredUsers(users) { localStorage.setItem('disciplineos_users', JSON.stringify(users)) }

function getStoredSession() {
    try { return JSON.parse(localStorage.getItem('disciplineos_session') || 'null') }
    catch { return null }
}
function setStoredSession(session) {
    if (session) localStorage.setItem('disciplineos_session', JSON.stringify(session))
    else localStorage.removeItem('disciplineos_session')
}

function getLoginAttempts() {
    try { return JSON.parse(localStorage.getItem('disciplineos_login_attempts') || '{"count":0,"lockedUntil":null}') }
    catch { return { count: 0, lockedUntil: null } }
}
function setLoginAttempts(data) { localStorage.setItem('disciplineos_login_attempts', JSON.stringify(data)) }

function getTheme() { return localStorage.getItem('disciplineos_theme') || 'dark' }
function setStoredTheme(t) { localStorage.setItem('disciplineos_theme', t) }

export function getTodayStr() { return new Date().toISOString().split('T')[0] }
function getYesterdayStr() {
    const d = new Date(); d.setDate(d.getDate() - 1)
    return d.toISOString().split('T')[0]
}

// ── Badge definitions ───
const BADGE_DEFS = [
    { id: 'first_checkin', name: 'First Step', desc: 'Complete your first check-in', icon: '🌱', check: u => Object.keys(u.checkins || {}).length >= 1 },
    { id: 'streak_7', name: '7-Day Warrior', desc: 'Reach a 7-day streak', icon: '🔥', check: u => (u.bestStreak || u.streak || 0) >= 7 },
    { id: 'streak_30', name: '30-Day Legend', desc: 'Reach a 30-day streak', icon: '⚡', check: u => (u.bestStreak || u.streak || 0) >= 30 },
    { id: 'streak_100', name: 'Centurion', desc: 'Reach a 100-day streak', icon: '👑', check: u => (u.bestStreak || u.streak || 0) >= 100 },
    {
        id: 'focus_1h', name: 'Deep Diver', desc: 'Complete 60 min of focus in one day', icon: '🧠', check: (u) => {
            const today = getTodayStr()
            const mins = (u.focusSessions || []).filter(s => s.date === today).reduce((a, s) => a + s.duration, 0)
            return mins >= 60
        }
    },
    { id: 'focus_total_10h', name: 'Focus Master', desc: 'Accumulate 10 hours of total focus', icon: '🎯', check: u => (u.totalFocusMinutes || 0) >= 600 },
    { id: 'journal_first', name: 'Reflector', desc: 'Write your first journal entry', icon: '📝', check: u => (u.journal || []).length >= 1 },
    { id: 'journal_7', name: 'Chronicler', desc: 'Write 7 journal entries', icon: '📖', check: u => (u.journal || []).length >= 7 },
    { id: 'urge_survived', name: 'Urge Survivor', desc: 'Survive your first urge', icon: '🛡️', check: u => (u.urges || []).length >= 1 },
    { id: 'urge_10', name: 'Iron Will', desc: 'Survive 10 urges', icon: '💎', check: u => (u.urges || []).filter(x => x.survived).length >= 10 },
    { id: 'routine_complete', name: 'Morning Champion', desc: 'Complete a full morning routine', icon: '☀️', check: u => (u.routineCompletions || 0) >= 1 },
    { id: 'all_paths', name: 'Completionist', desc: 'Activate all 5 transformation paths', icon: '🌟', check: u => (u.paths || []).length >= 5 },
    { id: 'goal_complete', name: 'Goal Crusher', desc: 'Complete a custom goal', icon: '🏆', check: u => (u.goals || []).some(g => g.completed) },
]

export { BADGE_DEFS }

// ── Quotes ───
const QUOTES = [
    { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
    { text: "We are what we repeatedly do. Excellence is not an act, but a habit.", author: "Aristotle" },
    { text: "The pain of discipline weighs ounces. The pain of regret weighs tons.", author: "Jim Rohn" },
    { text: "Success is nothing more than a few simple disciplines practiced every day.", author: "Jim Rohn" },
    { text: "Motivation gets you going, but discipline keeps you growing.", author: "John Maxwell" },
    { text: "Freedom is nothing but a chance to be better.", author: "Albert Camus" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "You will never always be motivated, so you must learn to be disciplined.", author: "Unknown" },
    { text: "Small disciplines repeated with consistency lead to great achievements.", author: "John Maxwell" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Your body hears everything your mind says. Stay positive.", author: "Unknown" },
    { text: "Fall seven times. Stand up eight.", author: "Japanese Proverb" },
    { text: "Every day is a new chance to change your life.", author: "Unknown" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
]

export function getDailyQuote() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000)
    return QUOTES[dayOfYear % QUOTES.length]
}

// ── Default morning routine ───
const DEFAULT_ROUTINE = [
    { id: 'wake_early', label: 'Wake Up Early', emoji: '⏰' },
    { id: 'no_phone', label: 'No Phone for 30 Min', emoji: '📵' },
    { id: 'cold_shower', label: 'Cold Shower', emoji: '🚿' },
    { id: 'meditate', label: 'Meditate 10 Min', emoji: '🧘' },
    { id: 'exercise', label: 'Exercise', emoji: '💪' },
    { id: 'journal_morning', label: 'Morning Journal', emoji: '📝' },
]

export { DEFAULT_ROUTINE }

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [theme, setThemeState] = useState(getTheme())

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        setStoredTheme(theme)
    }, [theme])

    useEffect(() => {
        const session = getStoredSession()
        if (session) {
            const users = getStoredUsers()
            const found = users.find(u => u.email === session.email)
            if (found) setUser(found)
        }
        setLoading(false)
    }, [])

    function toggleTheme() {
        setThemeState(prev => prev === 'dark' ? 'light' : 'dark')
    }

    function register(email, password) {
        const users = getStoredUsers()
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Account already exists. Login?' }
        }
        const newUser = {
            email, password, paths: [], onboardingComplete: false,
            streak: 0, bestStreak: 0, lastCheckin: null, checkins: {},
            focusSessions: [], totalFocusMinutes: 0,
            journal: [], urges: [], goals: [],
            routineItems: DEFAULT_ROUTINE.map(r => r.id),
            routineCompletions: 0, routineToday: {},
            badges: [], relapses: [],
            createdAt: new Date().toISOString()
        }
        users.push(newUser)
        setStoredUsers(users)
        setUser(newUser)
        setStoredSession({ email })
        return { success: true }
    }

    function login(email, password) {
        const attempts = getLoginAttempts()
        if (attempts.lockedUntil && Date.now() < attempts.lockedUntil) {
            const minutes = Math.ceil((attempts.lockedUntil - Date.now()) / 60000)
            return { success: false, error: `Too many attempts. Try again in ${minutes} minutes.`, locked: true }
        }
        const users = getStoredUsers()
        const found = users.find(u => u.email === email && u.password === password)
        if (!found) {
            const newCount = (attempts.count || 0) + 1
            if (newCount >= 5) {
                setLoginAttempts({ count: newCount, lockedUntil: Date.now() + 15 * 60 * 1000 })
                return { success: false, error: 'Too many attempts. Try again in 15 minutes.', locked: true }
            }
            setLoginAttempts({ count: newCount, lockedUntil: null })
            return { success: false, error: 'Invalid credentials' }
        }
        setLoginAttempts({ count: 0, lockedUntil: null })
        setUser(found)
        setStoredSession({ email })
        return { success: true }
    }

    function logout() { setUser(null); setStoredSession(null) }

    function updateUser(updates) {
        const users = getStoredUsers()
        const idx = users.findIndex(u => u.email === user.email)
        if (idx === -1) return
        const updated = { ...users[idx], ...updates }
        users[idx] = updated
        setStoredUsers(users)
        setUser(updated)
    }

    function completeOnboarding(paths) {
        updateUser({ paths, onboardingComplete: true, streak: 1, lastCheckin: null })
    }

    function checkIn() {
        const today = getTodayStr()
        if (user.lastCheckin === today) return { success: false, error: 'Already checked in today' }
        const yesterday = getYesterdayStr()
        let newStreak, wasReset = false
        if (user.lastCheckin === yesterday) {
            newStreak = (user.streak || 0) + 1
        } else {
            newStreak = 1
            if (user.lastCheckin) wasReset = true
        }
        const bestStreak = Math.max(user.bestStreak || 0, newStreak)
        const checkins = { ...user.checkins, [today]: true }
        updateUser({ streak: newStreak, bestStreak, lastCheckin: today, checkins })
        refreshBadges()
        return { success: true, streak: newStreak, wasReset }
    }

    function saveFocusSession(durationMinutes) {
        const sessions = [...(user.focusSessions || []), {
            date: getTodayStr(), duration: durationMinutes, timestamp: Date.now()
        }]
        const totalFocusMinutes = (user.totalFocusMinutes || 0) + durationMinutes
        updateUser({ focusSessions: sessions, totalFocusMinutes })
        setTimeout(() => refreshBadges(), 100)
    }

    // ── Journal ───
    function addJournalEntry(entry) {
        const journal = [...(user.journal || []), {
            id: Date.now(), date: getTodayStr(), timestamp: Date.now(),
            text: entry.text, mood: entry.mood, tags: entry.tags || []
        }]
        updateUser({ journal })
        setTimeout(() => refreshBadges(), 100)
    }

    function deleteJournalEntry(id) {
        const journal = (user.journal || []).filter(j => j.id !== id)
        updateUser({ journal })
    }

    // ── Urges ───
    function logUrge(urgeData) {
        const urges = [...(user.urges || []), {
            id: Date.now(), date: getTodayStr(), timestamp: Date.now(),
            survived: urgeData.survived, trigger: urgeData.trigger,
            duration: urgeData.duration, notes: urgeData.notes || ''
        }]
        updateUser({ urges })
        setTimeout(() => refreshBadges(), 100)
    }

    // ── Relapse ───
    function logRelapse(reason) {
        const relapses = [...(user.relapses || []), {
            id: Date.now(), date: getTodayStr(), timestamp: Date.now(),
            reason, streakAtTime: user.streak
        }]
        updateUser({ relapses, streak: 0 })
    }

    // ── Goals ───
    function addGoal(goal) {
        const goals = [...(user.goals || []), {
            id: Date.now(), title: goal.title, targetDays: goal.targetDays,
            startDate: getTodayStr(), completed: false, completedDate: null
        }]
        updateUser({ goals })
    }

    function completeGoal(id) {
        const goals = (user.goals || []).map(g =>
            g.id === id ? { ...g, completed: true, completedDate: getTodayStr() } : g
        )
        updateUser({ goals })
        setTimeout(() => refreshBadges(), 100)
    }

    function deleteGoal(id) {
        const goals = (user.goals || []).filter(g => g.id !== id)
        updateUser({ goals })
    }

    // ── Routine ───
    function toggleRoutineItem(itemId) {
        const today = getTodayStr()
        const routineToday = { ...(user.routineToday || {}) }
        if (routineToday._date !== today) {
            // New day - reset
            Object.keys(routineToday).forEach(k => { if (k !== '_date') delete routineToday[k] })
            routineToday._date = today
        }
        routineToday[itemId] = !routineToday[itemId]
        const allItems = user.routineItems || DEFAULT_ROUTINE.map(r => r.id)
        const allDone = allItems.every(id => routineToday[id])
        let routineCompletions = user.routineCompletions || 0
        if (allDone) routineCompletions++
        updateUser({ routineToday, routineCompletions })
        if (allDone) setTimeout(() => refreshBadges(), 100)
    }

    function getRoutineStatus() {
        const today = getTodayStr()
        const rt = user?.routineToday || {}
        if (rt._date !== today) return {}
        return rt
    }

    // ── Badges ───
    function refreshBadges() {
        if (!user) return
        const users = getStoredUsers()
        const idx = users.findIndex(u => u.email === user.email)
        if (idx === -1) return
        const currentUser = users[idx]
        const earned = []
        BADGE_DEFS.forEach(b => {
            if (b.check(currentUser)) earned.push(b.id)
        })
        if (JSON.stringify(earned) !== JSON.stringify(currentUser.badges || [])) {
            currentUser.badges = earned
            users[idx] = currentUser
            setStoredUsers(users)
            setUser({ ...currentUser })
        }
    }

    function changePassword(currentPassword, newPassword) {
        if (user.password !== currentPassword) return { success: false, error: 'Current password is incorrect' }
        const users = getStoredUsers()
        const idx = users.findIndex(u => u.email === user.email)
        users[idx].password = newPassword
        setStoredUsers(users)
        setUser(users[idx])
        return { success: true }
    }

    function deleteAccount() {
        const users = getStoredUsers().filter(u => u.email !== user.email)
        setStoredUsers(users)
        setUser(null)
        setStoredSession(null)
    }

    function getTodayFocusMinutes() {
        const today = getTodayStr()
        return (user?.focusSessions || []).filter(s => s.date === today).reduce((sum, s) => sum + s.duration, 0)
    }

    function getWeeklyData() {
        const data = []
        for (let i = 6; i >= 0; i--) {
            const d = new Date(); d.setDate(d.getDate() - i)
            const dateStr = d.toISOString().split('T')[0]
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
            data.push({
                day: dayNames[d.getDay()], date: dateStr,
                checkedIn: !!user?.checkins?.[dateStr],
                focusMinutes: (user?.focusSessions || []).filter(s => s.date === dateStr).reduce((sum, s) => sum + s.duration, 0)
            })
        }
        return data
    }

    function getWeeklyReport() {
        const data = getWeeklyData()
        const daysChecked = data.filter(d => d.checkedIn).length
        const totalFocus = data.reduce((s, d) => s + d.focusMinutes, 0)
        const avgFocus = Math.round(totalFocus / 7)
        const journalThisWeek = (user?.journal || []).filter(j => {
            const d = new Date(); d.setDate(d.getDate() - 7)
            return new Date(j.timestamp) >= d
        }).length
        return { daysChecked, totalFocus, avgFocus, journalThisWeek, data }
    }

    function exportUserData() {
        const exportData = { ...user }
        delete exportData.password
        return JSON.stringify(exportData, null, 2)
    }

    const isCheckedInToday = user?.lastCheckin === getTodayStr()

    const value = {
        user, loading, theme, toggleTheme,
        isAuthenticated: !!user,
        isOnboardingComplete: user?.onboardingComplete,
        isCheckedInToday,
        register, login, logout, updateUser, completeOnboarding,
        checkIn, saveFocusSession,
        addJournalEntry, deleteJournalEntry,
        logUrge, logRelapse,
        addGoal, completeGoal, deleteGoal,
        toggleRoutineItem, getRoutineStatus,
        refreshBadges,
        changePassword, deleteAccount,
        getTodayFocusMinutes, getWeeklyData, getWeeklyReport, exportUserData
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
