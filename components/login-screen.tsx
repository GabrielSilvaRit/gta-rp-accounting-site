"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Lock, UserIcon } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@/app/page"

interface LoginScreenProps {
  onLogin: (user: User) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const supabase = createClient()

      const { data: usuarios, error: fetchError } = await supabase
        .from("usuarios")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single()

      if (fetchError || !usuarios) {
        setError("Credenciais inválidas")
        setTimeout(() => setError(""), 3000)
        return
      }

      const user: User = {
        id: usuarios.id,
        username: usuarios.username,
        password: usuarios.password,
        isAdmin: usuarios.cargo === "admin",
        cargo: usuarios.cargo,
      }

      onLogin(user)
    } catch (err) {
      setError("Erro ao fazer login")
      setTimeout(() => setError(""), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary p-4 md:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,oklch(0.68_0.24_330_/_0.1),transparent)]" />

      <Card className="w-full max-w-md p-6 md:p-8 space-y-6 bg-card/80 backdrop-blur-xl border-primary/20 glow-animation relative z-10">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 flex items-center justify-center">
              <Lock className="w-8 h-8 md:w-10 md:h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            V.N.A
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm">Sistema de Gestão Financeira</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-foreground text-sm md:text-base">
              Usuário
            </Label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 bg-secondary/50 border-border focus:border-primary text-sm md:text-base"
                placeholder="Digite seu usuário"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground text-sm md:text-base">
              Senha
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 bg-secondary/50 border-border focus:border-primary text-sm md:text-base"
                placeholder="Digite sua senha"
                disabled={isLoading}
              />
            </div>
          </div>

          {error && <p className="text-destructive text-sm text-center">{error}</p>}

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm md:text-base"
            disabled={isLoading}
          >
            {isLoading ? "Entrando..." : "Entrar no Sistema"}
          </Button>
        </form>

        <div className="text-center text-xs text-muted-foreground">
          <p>GTA RP - Sistema Protegido</p>
        </div>
      </Card>
    </div>
  )
}
