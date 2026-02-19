import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, requireOnboarding = false }) {
    const { isAuthenticated, isOnboardingComplete, loading } = useAuth()

    if (loading) return null

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (requireOnboarding && !isOnboardingComplete) {
        return <Navigate to="/onboarding" replace />
    }

    return children
}
