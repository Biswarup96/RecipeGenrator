import React from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  const handleLogout = async () => {
    const token = localStorage.getItem("token")

    try {
      const res = await fetch("http://127.0.0.1:8000/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        const error = await res.json()
        console.error("Logout failed:", error)
        alert(error.detail || "Failed to log out. Please try again.")
        return
      }

      await res.json()
      localStorage.removeItem("token")
      alert("Logged out successfully!")
      navigate("/")
    } catch (err) {
      console.error("Logout error:", err)
      alert("Something went wrong during logout!")
    }
  }

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo / Brand */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-2xl">🍳</span>
          <h1 className="text-xl md:text-2xl font-semibold tracking-wide hover:text-yellow-300 transition">
            Pantry<span className="text-yellow-300 font-bold">Chef</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          {token ? (
            <>
              <Link to="/dashboard" className="hover:text-yellow-300 transition">
                Dashboard
              </Link>
              <Link to="/pantry" className="hover:text-yellow-300 transition">
                My Pantry
              </Link>
              <Link to="/recipes" className="hover:text-yellow-300 transition">
                Recipes
              </Link>
              <button
                onClick={handleLogout}
                className="bg-yellow-400 text-indigo-800 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-yellow-400 text-indigo-800 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu (optional burger icon) */}
        <div className="md:hidden">
          <button
            className="text-white focus:outline-none hover:text-yellow-300"
            onClick={() => alert("Mobile menu toggle can go here")}
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  )
}
