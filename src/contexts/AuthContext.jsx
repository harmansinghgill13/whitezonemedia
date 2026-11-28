import { createContext, useContext, useState, useEffect } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db, googleProvider } from '../config/firebase'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)

  async function signup(email, password, displayName) {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(result.user, { displayName })
    await setDoc(doc(db, 'users', result.user.uid), {
      email,
      displayName,
      role: 'user',
      createdAt: new Date().toISOString()
    })
    return result
  }

  async function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  async function loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider)
    const userDoc = await getDoc(doc(db, 'users', result.user.uid))
    if (!userDoc.exists()) {
      await setDoc(doc(db, 'users', result.user.uid), {
        email: result.user.email,
        displayName: result.user.displayName,
        role: 'user',
        createdAt: new Date().toISOString()
      })
    }
    return result
  }

  function logout() {
    return signOut(auth)
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email)
  }

  async function getUserRole(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid))
      if (userDoc.exists()) {
        return userDoc.data().role
      }
      return 'user'
    } catch (err) {
      console.error('Error getting user role:', err)
      return 'user'
    }
  }

  useEffect(() => {
    let timeoutId = null
    try {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        setCurrentUser(user)
        if (user) {
          const role = await getUserRole(user.uid)
          setUserRole(role)
        } else {
          setUserRole(null)
        }
        setLoading(false)
      })
      // Safety timeout: unblock auth-gated routes even if Firebase auth never
      // resolves (e.g. offline / blocked endpoint). Public pages no longer wait
      // on this, so a short timeout is fine.
      timeoutId = setTimeout(() => setLoading(false), 2500)
      return () => {
        unsubscribe()
        if (timeoutId) clearTimeout(timeoutId)
      }
    } catch (err) {
      console.error('Auth initialization error:', err)
      setLoading(false)
      return () => {}
    }
  }, [])

  const value = {
    currentUser,
    userRole,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    isAdmin: userRole === 'admin'
  }

  // Render children immediately so public pages (Home, About, Portfolio, …) are
  // never blocked on Firebase auth. Only ProtectedRoute consults `loading`.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/** Small spinner used only on auth-gated routes while auth state resolves. */
export function AuthSpinner() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'sans-serif',
      color: '#64748b',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '3px solid #e2e8f0',
          borderTopColor: '#ec4899',
          borderRadius: '50%',
          margin: '0 auto 16px',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ margin: 0, fontSize: '14px' }}>Signing you in...</p>
      </div>
    </div>
  )
}
