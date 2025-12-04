"use client"

import { useState, useEffect } from "react"
import { LoginScreen } from "@/components/login-screen"
import { Dashboard } from "@/components/dashboard"

export interface User {
  id?: string
  username: string
  password: string
  isAdmin: boolean
  cargo?: "admin" | "gerente" | "membro"
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    const authStatus = localStorage.getItem("vna_auth")
    const userData = localStorage.getItem("vna_user")
    if (authStatus === "true" && userData) {
      setIsAuthenticated(true)
      setCurrentUser(JSON.parse(userData))
    }
  }, [])

  const handleLogin = (user: User) => {
    localStorage.setItem("vna_auth", "true")
    localStorage.setItem("vna_user", JSON.stringify(user))
    setIsAuthenticated(true)
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem("vna_auth")
    localStorage.removeItem("vna_user")
    setIsAuthenticated(false)
    setCurrentUser(null)
  }

  if (!isAuthenticated || !currentUser) {
    return <LoginScreen onLogin={handleLogin} />
  }

  return <Dashboard onLogout={handleLogout} currentUser={currentUser} />
}
