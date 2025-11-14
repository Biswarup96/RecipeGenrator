import  { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Register from "./Pages/Register"
import Dashboard from "./Pages/Dashboard"
import Pantry from "./Pages/Pantry"
import Recipes from "./Pages/Recipes"
import NotFound from "./Pages/NotFound"
import Login from "./Pages/Login"
import Navbar from "./components/Navbar"

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"))

  useEffect(() => {
    const handleStorageChange = () => setToken(localStorage.getItem("token"))
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <Router>
      {token && <Navbar />}

      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Routes>
          <Route
            path="/"
            element={
              token ? <Navigate to="/dashboard" replace /> : <Login onLogin={() => setToken(localStorage.getItem("token"))} />
            }
          />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" replace />} />
          <Route path="/pantry" element={token ? <Pantry /> : <Navigate to="/" replace />} />
          <Route path="/recipes" element={token ? <Recipes /> : <Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}
