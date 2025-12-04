"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf, Plus, Check, X } from "lucide-react"
import type { User } from "@/app/page"

interface FarmRecord {
  id: string
  username: string
  cloro: number
  aguaDestilada: number
  entregouPara: string
  data: string
  aprovado: boolean
  aprovadoPor?: string
}

interface FarmManagementProps {
  currentUser: User
}

export function FarmManagement({ currentUser }: FarmManagementProps) {
  const [farms, setFarms] = useState<FarmRecord[]>([])
  const [showForm, setShowForm] = useState(false)
  const [cloro, setCloro] = useState("")
  const [aguaDestilada, setAguaDestilada] = useState("")
  const [entregouPara, setEntregouPara] = useState("")
  const [gerentes, setGerentes] = useState<User[]>([])
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const savedFarms = localStorage.getItem("cartel_farms")
    if (savedFarms) {
      setFarms(JSON.parse(savedFarms))
    }

    const savedUsers = localStorage.getItem("cartel_users")
    if (savedUsers) {
      const users: User[] = JSON.parse(savedUsers)
      const gerentesOnly = users.filter((u) => u.cargo === "gerente" || u.cargo === "admin")
      setGerentes(gerentesOnly)
    }
  }, [])

  const saveFarms = (updatedFarms: FarmRecord[]) => {
    localStorage.setItem("cartel_farms", JSON.stringify(updatedFarms))
    setFarms(updatedFarms)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!cloro || !aguaDestilada || !entregouPara) {
      setError("Preencha todos os campos")
      setTimeout(() => setError(""), 3000)
      return
    }

    const cloroNum = Number.parseInt(cloro)
    const aguaNum = Number.parseInt(aguaDestilada)

    if (isNaN(cloroNum) || isNaN(aguaNum)) {
      setError("Valores inválidos")
      setTimeout(() => setError(""), 3000)
      return
    }

    const newFarm: FarmRecord = {
      id: Date.now().toString(),
      username: currentUser.username,
      cloro: cloroNum,
      aguaDestilada: aguaNum,
      entregouPara,
      data: new Date().toISOString(),
      aprovado: false,
    }

    const updatedFarms = [...farms, newFarm]
    saveFarms(updatedFarms)

    setCloro("")
    setAguaDestilada("")
    setEntregouPara("")
    setShowForm(false)
    setSuccess("Farm registrado com sucesso!")
    setTimeout(() => setSuccess(""), 3000)
  }

  const handleAprovar = (farmId: string) => {
    const farm = farms.find((f) => f.id === farmId)
    if (!farm) return

    const podeAprovar =
      currentUser.cargo === "admin" ||
      (currentUser.cargo === "gerente" && currentUser.username === farm.entregouPara) ||
      currentUser.username === farm.entregouPara

    if (!podeAprovar) {
      setError("Você não tem permissão para aprovar este farm")
      setTimeout(() => setError(""), 3000)
      return
    }

    const updatedFarms = farms.map((f) =>
      f.id === farmId ? { ...f, aprovado: true, aprovadoPor: currentUser.username } : f,
    )
    saveFarms(updatedFarms)
    setSuccess("Farm aprovado!")
    setTimeout(() => setSuccess(""), 3000)
  }

  const handleRejeitar = (farmId: string) => {
    const farm = farms.find((f) => f.id === farmId)
    if (!farm) return

    const podeRejeitar =
      currentUser.cargo === "admin" ||
      (currentUser.cargo === "gerente" && currentUser.username === farm.entregouPara) ||
      currentUser.username === farm.entregouPara

    if (!podeRejeitar) {
      setError("Você não tem permissão para rejeitar este farm")
      setTimeout(() => setError(""), 3000)
      return
    }

    const updatedFarms = farms.filter((f) => f.id !== farmId)
    saveFarms(updatedFarms)
    setSuccess("Farm rejeitado!")
    setTimeout(() => setSuccess(""), 3000)
  }

  const farmsExibir =
    currentUser.cargo === "admin"
      ? farms
      : farms.filter((f) => f.username === currentUser.username || f.entregouPara === currentUser.username)

  const farmsPendentes = farmsExibir.filter((f) => !f.aprovado)
  const farmsAprovados = farmsExibir.filter((f) => f.aprovado)

  const metaDiaria = { cloro: 1500, aguaDestilada: 1500 }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">Gerenciamento de Farm</h2>
            <p className="text-muted-foreground">
              Meta Diária: {metaDiaria.cloro} Cloro + {metaDiaria.aguaDestilada} Água Destilada
            </p>
          </div>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Farm
        </Button>
      </div>

      {success && (
        <div className="p-4 bg-accent/20 border border-accent rounded-lg">
          <p className="text-accent text-sm">{success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-destructive/20 border border-destructive rounded-lg">
          <p className="text-destructive text-sm">{error}</p>
        </div>
      )}

      {showForm && (
        <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
          <h3 className="text-xl font-semibold text-foreground mb-4">Registrar Nova Entrega</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cloro">Quantidade de Cloro</Label>
                <Input
                  id="cloro"
                  type="text"
                  value={cloro}
                  onChange={(e) => setCloro(e.target.value.replace(/\D/g, ""))}
                  className="bg-secondary/50 border-border"
                  placeholder="Ex: 1500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="agua">Quantidade de Água Destilada</Label>
                <Input
                  id="agua"
                  type="text"
                  value={aguaDestilada}
                  onChange={(e) => setAguaDestilada(e.target.value.replace(/\D/g, ""))}
                  className="bg-secondary/50 border-border"
                  placeholder="Ex: 1500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="entregou">Entregou Para</Label>
              <select
                id="entregou"
                value={entregouPara}
                onChange={(e) => setEntregouPara(e.target.value)}
                className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-md text-foreground"
              >
                <option value="">Selecione um gerente</option>
                {gerentes.map((gerente) => (
                  <option key={gerente.username} value={gerente.username}>
                    {gerente.username} ({gerente.cargo === "admin" ? "Admin" : "Gerente"})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                Registrar
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
          <h3 className="text-xl font-semibold text-foreground mb-4">Farms Pendentes</h3>
          <div className="space-y-3">
            {farmsPendentes.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">Nenhum farm pendente</p>
            ) : (
              farmsPendentes.map((farm) => (
                <div key={farm.id} className="p-4 bg-secondary/30 rounded-lg border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{farm.username}</p>
                    <p className="text-xs text-muted-foreground">{new Date(farm.data).toLocaleDateString("pt-BR")}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p>
                      Cloro: <span className="text-primary font-semibold">{farm.cloro}</span>
                    </p>
                    <p>
                      Água: <span className="text-primary font-semibold">{farm.aguaDestilada}</span>
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">Entregou para: {farm.entregouPara}</p>

                  {(currentUser.cargo === "admin" ||
                    currentUser.username === farm.entregouPara ||
                    (currentUser.cargo === "gerente" && currentUser.username === farm.entregouPara)) && (
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => handleAprovar(farm.id)}
                        className="flex-1 bg-accent hover:bg-accent/90"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Aprovar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRejeitar(farm.id)}
                        className="flex-1 border-destructive/50 text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Rejeitar
                      </Button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
          <h3 className="text-xl font-semibold text-foreground mb-4">Farms Aprovados</h3>
          <div className="space-y-3">
            {farmsAprovados.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">Nenhum farm aprovado</p>
            ) : (
              farmsAprovados.map((farm) => (
                <div key={farm.id} className="p-4 bg-accent/10 rounded-lg border border-accent/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{farm.username}</p>
                    <p className="text-xs text-muted-foreground">{new Date(farm.data).toLocaleDateString("pt-BR")}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p>
                      Cloro: <span className="text-accent font-semibold">{farm.cloro}</span>
                    </p>
                    <p>
                      Água: <span className="text-accent font-semibold">{farm.aguaDestilada}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <p className="text-muted-foreground">Entregou para: {farm.entregouPara}</p>
                    <p className="text-accent">Aprovado por: {farm.aprovadoPor}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
