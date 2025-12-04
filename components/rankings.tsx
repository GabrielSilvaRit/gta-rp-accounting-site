"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Trophy, TrendingUp, Award } from "lucide-react"
import type { LimpezaRecord } from "@/lib/storage"

interface RankingData {
  username: string
  totalOrganizacao: number
  totalPessoal: number
  countOrganizacao: number
  countPessoal: number
}

export function Rankings() {
  const [rankings, setRankings] = useState<RankingData[]>([])

  useEffect(() => {
    loadRankings()
  }, [])

  const loadRankings = () => {
    const records = localStorage.getItem("cartel_records")
    if (!records) {
      setRankings([])
      return
    }

    const parsedRecords: (LimpezaRecord & { username: string })[] = JSON.parse(records)
    const userMap = new Map<string, RankingData>()

    parsedRecords.forEach((record) => {
      const username = record.username || "Desconhecido"
      if (!userMap.has(username)) {
        userMap.set(username, {
          username,
          totalOrganizacao: 0,
          totalPessoal: 0,
          countOrganizacao: 0,
          countPessoal: 0,
        })
      }

      const userData = userMap.get(username)!
      if (record.tipoFarm === "organizacao") {
        userData.totalOrganizacao += record.valorLimpo
        userData.countOrganizacao += 1
      } else {
        userData.totalPessoal += record.valorLimpo
        userData.countPessoal += 1
      }
    })

    setRankings(Array.from(userMap.values()))
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const rankingOrganizacao = [...rankings].sort((a, b) => b.totalOrganizacao - a.totalOrganizacao)
  const rankingPessoal = [...rankings].sort((a, b) => b.totalPessoal - a.totalPessoal)

  const RankingCard = ({
    title,
    icon,
    data,
    type,
  }: {
    title: string
    icon: React.ReactNode
    data: RankingData[]
    type: "organizacao" | "pessoal"
  }) => (
    <Card className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">{icon}</div>
        <div>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">Top performers</p>
        </div>
      </div>

      <div className="space-y-3">
        {data.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-8">Nenhum registro ainda</p>
        ) : (
          data.map((user, index) => {
            const value = type === "organizacao" ? user.totalOrganizacao : user.totalPessoal
            const count = type === "organizacao" ? user.countOrganizacao : user.countPessoal

            if (count === 0) return null

            return (
              <div
                key={user.username}
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      index === 0
                        ? "bg-accent text-accent-foreground"
                        : index === 1
                          ? "bg-primary/50 text-primary-foreground"
                          : index === 2
                            ? "bg-primary/30 text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{user.username}</p>
                    <p className="text-xs text-muted-foreground">{count} limpezas</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{formatCurrency(value)}</p>
                  <p className="text-xs text-muted-foreground">Total limpo</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Trophy className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-foreground">Rankings</h2>
          <p className="text-muted-foreground">Top usuários por tipo de farm</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RankingCard
          title="Farm da Organização"
          icon={<Award className="w-6 h-6 text-primary" />}
          data={rankingOrganizacao}
          type="organizacao"
        />
        <RankingCard
          title="Farm Pessoal"
          icon={<TrendingUp className="w-6 h-6 text-accent" />}
          data={rankingPessoal}
          type="pessoal"
        />
      </div>
    </div>
  )
}
