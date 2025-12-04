"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { DollarSign, TrendingUp, Users, Activity, PieChartIcon } from "lucide-react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface LimpezaRecord {
  tipoFarm: "organizacao" | "pessoal"
  valorRoupa: number
  porcentagem: number
  valorTaxa: number
  valorLimpo: number
  percentBanco: number
  percentAtendente: number
  valorBanco: number
  valorAtendente: number
  data: string
  username: string
}

export function Stats() {
  const [records, setRecords] = useState<LimpezaRecord[]>([])
  const [totalBanco, setTotalBanco] = useState(0)
  const [totalAtendente, setTotalAtendente] = useState(0)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const storedRecords = localStorage.getItem("cartel_records")
    const data: LimpezaRecord[] = storedRecords ? JSON.parse(storedRecords) : []
    setRecords(data)

    const banco = data.reduce((sum, r) => sum + r.valorBanco, 0)
    const atendente = data.reduce((sum, r) => sum + r.valorAtendente, 0)

    setTotalBanco(banco)
    setTotalAtendente(atendente)
  }

  const dailyData = records.reduce(
    (acc, record) => {
      const date = new Date(record.data).toLocaleDateString("pt-BR")
      const existing = acc.find((item) => item.date === date)

      if (existing) {
        existing.banco += record.valorBanco
        existing.atendente += record.valorAtendente
      } else {
        acc.push({
          date,
          banco: record.valorBanco,
          atendente: record.valorAtendente,
        })
      }

      return acc
    },
    [] as { date: string; banco: number; atendente: number }[],
  )

  const chartData = dailyData.slice(-7)

  const pieData = [
    { name: "Banco", value: totalBanco, color: "oklch(0.68 0.24 330)" },
    { name: "Atendentes", value: totalAtendente, color: "oklch(0.75 0.26 350)" },
  ]

  const farmData = records.reduce(
    (acc, record) => {
      if (record.tipoFarm === "organizacao") {
        acc.organizacao += record.valorLimpo
      } else {
        acc.pessoal += record.valorLimpo
      }
      return acc
    },
    { organizacao: 0, pessoal: 0 },
  )

  const farmPieData = [
    { name: "Farm Organização", value: farmData.organizacao, color: "oklch(0.68 0.24 330)" },
    { name: "Farm Pessoal", value: farmData.pessoal, color: "oklch(0.75 0.26 350)" },
  ]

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
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-card/50 backdrop-blur-xl border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total no Banco</p>
              <p className="text-2xl font-bold text-primary mt-1">{formatCurrency(totalBanco)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-xl border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Atendentes</p>
              <p className="text-2xl font-bold text-accent mt-1">{formatCurrency(totalAtendente)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-xl border-chart-3/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Registros</p>
              <p className="text-2xl font-bold text-chart-3 mt-1">{records.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-chart-3/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-chart-3" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-xl border-chart-4/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Processado</p>
              <p className="text-2xl font-bold text-chart-4 mt-1">{formatCurrency(totalBanco + totalAtendente)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-chart-4/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-chart-4" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      {records.length > 0 && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-xl border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <PieChartIcon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Distribuição: Banco vs Atendentes</h3>
              </div>
              <ChartContainer
                config={{
                  banco: { label: "Banco", color: "oklch(0.68 0.24 330)" },
                  atendente: { label: "Atendentes", color: "oklch(0.75 0.26 350)" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-card/90 backdrop-blur-xl border border-primary/20 rounded-lg p-3 shadow-lg">
                              <p className="text-sm font-semibold text-foreground">{payload[0].name}</p>
                              <p className="text-lg font-bold text-primary">
                                {formatCurrency(payload[0].value as number)}
                              </p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-xl border-accent/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <PieChartIcon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Por Tipo de Farm</h3>
              </div>
              <ChartContainer
                config={{
                  organizacao: { label: "Farm Organização", color: "oklch(0.68 0.24 330)" },
                  pessoal: { label: "Farm Pessoal", color: "oklch(0.75 0.26 350)" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={farmPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                      {farmPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-card/90 backdrop-blur-xl border border-primary/20 rounded-lg p-3 shadow-lg">
                              <p className="text-sm font-semibold text-foreground">{payload[0].name}</p>
                              <p className="text-lg font-bold text-accent">
                                {formatCurrency(payload[0].value as number)}
                              </p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </div>

          {/* Gráficos de Linha e Barra */}
          {chartData.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-card/50 backdrop-blur-xl border-primary/20">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Evolução Diária (7 dias)</h3>
                <ChartContainer
                  config={{
                    banco: { label: "Banco", color: "oklch(0.68 0.24 330)" },
                    atendente: { label: "Atendente", color: "oklch(0.75 0.26 350)" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.04 315)" />
                      <XAxis dataKey="date" stroke="oklch(0.6 0.05 315)" style={{ fontSize: "12px" }} />
                      <YAxis stroke="oklch(0.6 0.05 315)" style={{ fontSize: "12px" }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="banco" stroke="oklch(0.68 0.24 330)" strokeWidth={2} />
                      <Line type="monotone" dataKey="atendente" stroke="oklch(0.75 0.26 350)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>

              <Card className="p-6 bg-card/50 backdrop-blur-xl border-accent/20">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Comparativo por Dia</h3>
                <ChartContainer
                  config={{
                    banco: { label: "Banco", color: "oklch(0.68 0.24 330)" },
                    atendente: { label: "Atendente", color: "oklch(0.75 0.26 350)" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.04 315)" />
                      <XAxis dataKey="date" stroke="oklch(0.6 0.05 315)" style={{ fontSize: "12px" }} />
                      <YAxis stroke="oklch(0.6 0.05 315)" style={{ fontSize: "12px" }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="banco" fill="oklch(0.68 0.24 330)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="atendente" fill="oklch(0.75 0.26 350)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  )
}
