import { Navigate } from 'react-router-dom'
import { useAuth, AuthSpinner } from '../contexts/AuthContext'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser, isAdmin, loading } = useAuth()

  // While Firebase resolves the auth session, hold on the gated route instead of
  // bouncing a logged-in user to /login. Public pages never hit this path.
  if (loading) {
    return <AuthSpinner />
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}
