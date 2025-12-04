"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

export function Calculator() {
  const [valor, setValor] = useState("")

  const calcularResultados = (percentage: number) => {
    const valorNum = Number.parseFloat(valor.replace(/\./g, "").replace(/[^\d]/g, "")) || 0
    const percentValue = valorNum * (percentage / 100)
    const valorSemPercent = valorNum - percentValue
    const valorCom5PorcentoMenos = percentValue - percentValue * 0.05

    return {
      valorSemPercent,
      percentValue,
      valorCom5PorcentoMenos,
    }
  }

  const percentages = [30, 25, 20, 15]

  const formatarValor = (valor: string) => {
    const nums = valor.replace(/\D/g, "")
    if (!nums) return ""

    const num = Number.parseInt(nums)
    return num.toLocaleString("pt-BR")
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card/50 backdrop-blur-xl border-primary/20">
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Calculadora Automática
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <Label htmlFor="valor" className="text-foreground mb-2">
              Valor Base
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
              <Input
                id="valor"
                type="text"
                value={valor}
                onChange={(e) => {
                  const formatted = formatarValor(e.target.value)
                  setValor(formatted)
                }}
                placeholder="0"
                className="bg-secondary/50 border-border text-lg pl-10"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {percentages.map((percentage) => {
            const { valorSemPercent, percentValue, valorCom5PorcentoMenos } = calcularResultados(percentage)

            return (
              <Card key={percentage} className="p-4 bg-secondary/30 border-primary/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">{percentage}%</h3>
                  <Badge className="bg-primary/20 text-primary border-primary/30">Calculadora</Badge>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Valor Limpo:</span>
                    <span className="font-semibold text-primary">
                      R${" "}
                      {valorSemPercent.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Valor da Taxa:</span>
                    <span className="font-semibold text-accent">
                      R$ {percentValue.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Taxa menos 5%:</span>
                    <span className="font-semibold text-chart-3">
                      R${" "}
                      {valorCom5PorcentoMenos.toLocaleString("pt-BR", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      })}
                    </span>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
