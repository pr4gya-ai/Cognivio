import React, { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import History from './pages/History'
import Notes from './pages/Notes'
import Price from './pages/Price'
import PaymentSuccess from './pages/PaymentSuccess'
import PaymentFailed from './pages/PaymentFailed'
import './index.css'
import { getCurrentUser, serverURL } from './services/api.js'
import { useDispatch, useSelector } from 'react-redux'

// serverURL is re-exported here for any code that previously imported it
// from App.jsx. The single source of truth lives in services/api.js and
// respects VITE_API_URL (falling back to http://localhost:8000).
export { serverURL }

function App() {
  const dispatch = useDispatch()
  const { userData } = useSelector((state) => state.user)

  const [loading, setLoading] = useState(true)

  // Check for an existing session once, when the app loads.
  // Re-checking every time userData changes could log the user back in
  // right after they sign out.
  useEffect(() => {
    const fetchUser = async () => {
      await getCurrentUser(dispatch)
      setLoading(false)
    }

    fetchUser()
  }, [dispatch])

  console.log("Current user data:", userData)

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <Routes>

      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/auth" replace />}
      />

      <Route
        path="/auth"
        element={!userData ? <Auth /> : <Navigate to="/" replace />}
      />
  
      <Route
        path="/history"
        element={userData ? <History /> : <Navigate to="/auth" replace />}
      />

      <Route
        path="/notes"
        element={userData ? <Notes /> : <Navigate to="/auth" replace />}
      />

      <Route
        path="/price"
        element={userData ? <Price /> : <Navigate to="/auth" replace />}
      />

      <Route
        path="/payment-success" element={<PaymentSuccess/>}
      />

      <Route
        path="/payment-failed" element={<PaymentFailed/>}
      />

    </Routes>
  )
}

export default App
