"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { History } from "lucide-react"
import type { LimpezaRecord } from "@/lib/storage"

export function HistoricoLimpezas() {
  const [records, setRecords] = useState<LimpezaRecord[]>([])

  useEffect(() => {
    const savedRecords = localStorage.getItem("cartel_limpezas")
    if (savedRecords) {
      const parsed: LimpezaRecord[] = JSON.parse(savedRecords)
      setRecords(parsed.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()))
    }
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <History className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-foreground">Histórico de Limpezas</h2>
          <p className="text-muted-foreground">Todos os registros de limpeza realizados</p>
        </div>
      </div>

      <div className="grid gap-4">
        {records.length === 0 ? (
          <Card className="p-8 bg-card/80 backdrop-blur-xl border-primary/20">
            <p className="text-muted-foreground text-center">Nenhum registro encontrado</p>
          </Card>
        ) : (
          records.map((record, index) => (
            <Card key={index} className="p-6 bg-card/80 backdrop-blur-xl border-primary/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-lg font-semibold text-foreground">{record.username}</p>
                  <p className="text-sm text-muted-foreground">{new Date(record.data).toLocaleString("pt-BR")}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/20">
                  <p className="text-xs font-semibold text-primary">
                    {record.tipoFarm === "organizacao" ? "Farm Organização" : "Farm Pessoal"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Roupa Suja</p>
                  <p className="text-lg font-semibold text-foreground">{formatCurrency(record.valorRoupa)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Taxa ({record.porcentagem}%)</p>
                  <p className="text-lg font-semibold text-destructive">{formatCurrency(record.valorTaxa)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Dinheiro Limpo</p>
                  <p className="text-lg font-semibold text-accent">{formatCurrency(record.valorLimpo)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Divisão</p>
                  <p className="text-sm font-semibold text-foreground">
                    Banco: {record.percentBanco}% ({formatCurrency(record.valorBanco)})
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    Atendente: {record.percentAtendente}% ({formatCurrency(record.valorAtendente)})
                  </p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
