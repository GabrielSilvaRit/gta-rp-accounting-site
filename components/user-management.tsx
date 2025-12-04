"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus, Trash2, Shield } from "lucide-react"
import type { User } from "@/app/page"

export function UserManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [cargo, setCargo] = useState<"admin" | "gerente" | "membro">("membro")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    const savedUsers = localStorage.getItem("cartel_users")
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers))
    }
  }, [])

  const saveUsers = (updatedUsers: User[]) => {
    localStorage.setItem("cartel_users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
  }

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newUsername || !newPassword) {
      setError("Preencha todos os campos")
      setTimeout(() => setError(""), 3000)
      return
    }

    if (users.some((u) => u.username === newUsername)) {
      setError("Usuário já existe")
      setTimeout(() => setError(""), 3000)
      return
    }

    const newUser: User = {
      username: newUsername,
      password: newPassword,
      isAdmin: cargo === "admin",
      cargo: cargo,
    }

    const updatedUsers = [...users, newUser]
    saveUsers(updatedUsers)

    setNewUsername("")
    setNewPassword("")
    setCargo("membro")
    setSuccess("Usuário criado com sucesso!")
    setTimeout(() => setSuccess(""), 3000)
  }

  const handleDeleteUser = (username: string) => {
    if (username === "Admin") {
      setError("Não é possível deletar o Admin principal")
      setTimeout(() => setError(""), 3000)
      return
    }

    const updatedUsers = users.filter((u) => u.username !== username)
    saveUsers(updatedUsers)
    setSuccess("Usuário removido com sucesso!")
    setTimeout(() => setSuccess(""), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <UserPlus className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-foreground">Gerenciamento de Usuários</h2>
          <p className="text-muted-foreground">Crie e gerencie usuários do sistema</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
          <h3 className="text-xl font-semibold text-foreground mb-4">Criar Novo Usuário</h3>
          <form onSubmit={handleAddUser} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Nome de Usuário</Label>
              <Input
                id="username"
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                className="bg-secondary/50 border-border"
                placeholder="Digite o nome de usuário"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-secondary/50 border-border"
                placeholder="Digite a senha"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cargo">Cargo</Label>
              <select
                id="cargo"
                value={cargo}
                onChange={(e) => setCargo(e.target.value as "admin" | "gerente" | "membro")}
                className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-md text-foreground"
              >
                <option value="membro">Membro</option>
                <option value="gerente">Gerente</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}
            {success && <p className="text-accent text-sm">{success}</p>}

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              <UserPlus className="w-4 h-4 mr-2" />
              Criar Usuário
            </Button>
          </form>
        </Card>

        <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
          <h3 className="text-xl font-semibold text-foreground mb-4">Usuários Cadastrados</h3>
          <div className="space-y-3">
            {users.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">Nenhum usuário cadastrado</p>
            ) : (
              users.map((user) => (
                <div
                  key={user.username}
                  className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${user.isAdmin ? "bg-accent/20" : "bg-primary/20"}`}
                    >
                      {user.isAdmin ? (
                        <Shield className="w-5 h-5 text-accent" />
                      ) : (
                        <div className="w-5 h-5 text-primary">U</div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{user.username}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.cargo === "admin" ? "Administrador" : user.cargo === "gerente" ? "Gerente" : "Membro"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteUser(user.username)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    disabled={user.username === "Admin"}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
