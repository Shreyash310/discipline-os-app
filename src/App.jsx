import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardPage from './pages/DashboardPage'
import FocusPage from './pages/FocusPage'
import JournalPage from './pages/JournalPage'
import ProgressPage from './pages/ProgressPage'
import EmergencyPage from './pages/EmergencyPage'
import BreathePage from './pages/BreathePage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return (
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '100vh', background: 'var(--bg-primary)'
            }}>
                <div className="skeleton" style={{ width: 48, height: 48, borderRadius: '50%' }} />
            </div>
        )
    }

    return (
        <Routes>
            {/* Public */}
            <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

            {/* Protected */}
            <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute requireOnboarding><DashboardPage /></ProtectedRoute>} />
            <Route path="/focus" element={<ProtectedRoute requireOnboarding><FocusPage /></ProtectedRoute>} />
            <Route path="/journal" element={<ProtectedRoute requireOnboarding><JournalPage /></ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute requireOnboarding><ProgressPage /></ProtectedRoute>} />
            <Route path="/emergency" element={<ProtectedRoute requireOnboarding><EmergencyPage /></ProtectedRoute>} />
            <Route path="/breathe" element={<ProtectedRoute requireOnboarding><BreathePage /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute requireOnboarding><SettingsPage /></ProtectedRoute>} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}
