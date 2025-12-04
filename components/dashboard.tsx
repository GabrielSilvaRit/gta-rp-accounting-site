"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calculator } from "@/components/calculator"
import { RegistroLimpeza } from "@/components/registro-limpeza"
import { Stats } from "@/components/stats"
import { UserManagement } from "@/components/user-management"
import { Rankings } from "@/components/rankings"
import { FarmManagement } from "@/components/farm-management"
import { HistoricoLimpezas } from "@/components/historico-limpezas"
import { LogOut, CalculatorIcon, FileText, Users, Trophy, Leaf, History } from "lucide-react"
import type { User } from "@/app/page"

interface DashboardProps {
  onLogout: () => void
  currentUser: User
}

export function Dashboard({ onLogout, currentUser }: DashboardProps) {
  const [activeView, setActiveView] = useState<"dashboard" | "registro" | "users" | "rankings" | "farm" | "historico">(
    "dashboard",
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
      <header className="border-b border-primary/20 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">V</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                V.N.A
              </h1>
              <p className="text-xs text-muted-foreground">Sistema de Gestão - {currentUser.username}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={activeView === "dashboard" ? "default" : "ghost"}
              onClick={() => setActiveView("dashboard")}
              className={activeView === "dashboard" ? "bg-primary text-primary-foreground" : ""}
            >
              <CalculatorIcon className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeView === "registro" ? "default" : "ghost"}
              onClick={() => setActiveView("registro")}
              className={activeView === "registro" ? "bg-primary text-primary-foreground" : ""}
            >
              <FileText className="w-4 h-4 mr-2" />
              Registrar Limpeza
            </Button>
            <Button
              variant={activeView === "farm" ? "default" : "ghost"}
              onClick={() => setActiveView("farm")}
              className={activeView === "farm" ? "bg-primary text-primary-foreground" : ""}
            >
              <Leaf className="w-4 h-4 mr-2" />
              Farm
            </Button>
            <Button
              variant={activeView === "rankings" ? "default" : "ghost"}
              onClick={() => setActiveView("rankings")}
              className={activeView === "rankings" ? "bg-primary text-primary-foreground" : ""}
            >
              <Trophy className="w-4 h-4 mr-2" />
              Rankings
            </Button>
            {currentUser.isAdmin && (
              <Button
                variant={activeView === "historico" ? "default" : "ghost"}
                onClick={() => setActiveView("historico")}
                className={activeView === "historico" ? "bg-primary text-primary-foreground" : ""}
              >
                <History className="w-4 h-4 mr-2" />
                Histórico
              </Button>
            )}
            {currentUser.isAdmin && (
              <Button
                variant={activeView === "users" ? "default" : "ghost"}
                onClick={() => setActiveView("users")}
                className={activeView === "users" ? "bg-primary text-primary-foreground" : ""}
              >
                <Users className="w-4 h-4 mr-2" />
                Usuários
              </Button>
            )}
            <Button
              variant="outline"
              onClick={onLogout}
              className="border-destructive/50 text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeView === "dashboard" ? (
          <div className="space-y-8">
            <Stats />
            <Calculator />
          </div>
        ) : activeView === "registro" ? (
          <RegistroLimpeza currentUser={currentUser} />
        ) : activeView === "farm" ? (
          <FarmManagement currentUser={currentUser} />
        ) : activeView === "rankings" ? (
          <Rankings />
        ) : activeView === "historico" && currentUser.isAdmin ? (
          <HistoricoLimpezas />
        ) : activeView === "users" && currentUser.isAdmin ? (
          <UserManagement />
        ) : null}
      </main>

      <footer className="border-t border-primary/20 mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>V.N.A GTA RP © 2025 - Sistema de Gestão Financeira</p>
        </div>
      </footer>
    </div>
  )
}
