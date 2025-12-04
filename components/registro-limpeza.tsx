"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle2 } from "lucide-react"
import type { User } from "@/app/page"

interface RegistroLimpezaProps {
  currentUser: User
}

export function RegistroLimpeza({ currentUser }: RegistroLimpezaProps) {
  const [tipoFarm, setTipoFarm] = useState<"organizacao" | "pessoal">("organizacao")
  const [valorRoupa, setValorRoupa] = useState("")
  const [percentagemSelecionada, setPercentagemSelecionada] = useState<number | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  const valorNum = Number.parseFloat(valorRoupa.replace(/\./g, "").replace(/[^\d]/g, "")) || 0

  const getPercentOptions = () => {
    if (valorNum < 15000000) {
      return [30, 25]
    } else if (valorNum >= 15000000 && valorNum < 40000000) {
      return [25, 20]
    } else {
      return [20, 15]
    }
  }

  const calcularDivisao = () => {
    if (!percentagemSelecionada) return null

    const valorTaxa = valorNum * (percentagemSelecionada / 100)
    const valorLimpo = valorNum - valorTaxa

    let percentBanco = 0
    let percentAtendente = 0

    if (valorNum < 5000000) {
      if (tipoFarm === "organizacao") {
        percentBanco = 70
        percentAtendente = 30
      } else {
        percentBanco = 50
        percentAtendente = 50
      }
    } else {
      if (tipoFarm === "organizacao") {
        percentBanco = 70
        percentAtendente = 30
      } else {
        percentBanco = 50
        percentAtendente = 50
      }
    }

    const valorBanco = valorTaxa * (percentBanco / 100)
    const valorAtendente = valorTaxa * (percentAtendente / 100)

    return {
      valorTaxa,
      valorLimpo,
      percentBanco,
      percentAtendente,
      valorBanco,
      valorAtendente,
    }
  }

  const handleRegistrar = async () => {
    const resultado = calcularDivisao()
    if (!resultado) return

    const record = {
      tipoFarm,
      valorRoupa: valorNum,
      porcentagem: percentagemSelecionada!,
      valorTaxa: resultado.valorTaxa,
      valorLimpo: resultado.valorLimpo,
      percentBanco: resultado.percentBanco,
      percentAtendente: resultado.percentAtendente,
      valorBanco: resultado.valorBanco,
      valorAtendente: resultado.valorAtendente,
      data: new Date().toISOString(),
      username: currentUser.username,
    }

    const existingRecords = localStorage.getItem("cartel_records")
    const records = existingRecords ? JSON.parse(existingRecords) : []
    records.push(record)
    localStorage.setItem("cartel_records", JSON.stringify(records))

    const bancoAtual = Number.parseFloat(localStorage.getItem("cartel_banco_total") || "0")
    const novoBanco = bancoAtual + resultado.valorBanco
    localStorage.setItem("cartel_banco_total", novoBanco.toString())

    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setValorRoupa("")
      setPercentagemSelecionada(null)
      window.location.reload()
    }, 2000)
  }

  const formatarValor = (valor: string) => {
    const nums = valor.replace(/\D/g, "")
    if (!nums) return ""

    const num = Number.parseInt(nums)
    return num.toLocaleString("pt-BR")
  }

  const resultado = calcularDivisao()
  const percentOptions = getPercentOptions()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-8 bg-card/50 backdrop-blur-xl border-primary/20">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Registro de Roupa Limpa
        </h2>

        <div className="space-y-6">
          {/* Tipo de Farm */}
          <div className="space-y-3">
            <Label className="text-foreground text-lg">Tipo de Farm</Label>
            <RadioGroup value={tipoFarm} onValueChange={(value) => setTipoFarm(value as any)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    tipoFarm === "organizacao" ? "border-primary bg-primary/10" : "border-border bg-secondary/30"
                  }`}
                  onClick={() => setTipoFarm("organizacao")}
                >
                  <RadioGroupItem value="organizacao" id="organizacao" />
                  <Label htmlFor="organizacao" className="cursor-pointer flex-1">
                    <span className="font-semibold text-foreground">Farm da Organização</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {valorNum < 5000000 ? "70% Banco / 30% Atendente" : "70% Banco / 30% Atendente"}
                    </p>
                  </Label>
                </div>

                <div
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    tipoFarm === "pessoal" ? "border-accent bg-accent/10" : "border-border bg-secondary/30"
                  }`}
                  onClick={() => setTipoFarm("pessoal")}
                >
                  <RadioGroupItem value="pessoal" id="pessoal" />
                  <Label htmlFor="pessoal" className="cursor-pointer flex-1">
                    <span className="font-semibold text-foreground">Farm Pessoal</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {valorNum < 5000000 ? "50% Banco / 50% Atendente" : "50% Banco / 50% Atendente"}
                    </p>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Valor da Roupa */}
          <div className="space-y-3">
            <Label htmlFor="valorRoupa" className="text-foreground text-lg">
              Roupa (Dinheiro Sujo)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">R$</span>
              <Input
                id="valorRoupa"
                type="text"
                value={valorRoupa}
                onChange={(e) => {
                  const formatted = formatarValor(e.target.value)
                  setValorRoupa(formatted)
                  setPercentagemSelecionada(null)
                }}
                placeholder="0"
                className="bg-secondary/50 border-border text-xl h-14 pl-12"
              />
            </div>
            {valorNum > 0 && (
              <div className="flex gap-2">
                {valorNum < 15000000 && (
                  <Badge variant="outline" className="border-chart-1">
                    Abaixo de R$ 15M
                  </Badge>
                )}
                {valorNum >= 15000000 && valorNum < 40000000 && (
                  <Badge variant="outline" className="border-chart-2">
                    Entre R$ 15M e R$ 40M
                  </Badge>
                )}
                {valorNum >= 40000000 && (
                  <Badge variant="outline" className="border-chart-3">
                    Acima de R$ 40M
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Opções de Porcentagem */}
          {valorNum > 0 && (
            <div className="space-y-3">
              <Label className="text-foreground text-lg">Selecione a Porcentagem</Label>
              <div className="grid grid-cols-2 gap-4">
                {percentOptions.map((percent) => (
                  <button
                    key={percent}
                    onClick={() => setPercentagemSelecionada(percent)}
                    className={`p-6 rounded-lg border-2 transition-all ${
                      percentagemSelecionada === percent
                        ? "border-primary bg-primary/20 shadow-lg"
                        : "border-border bg-secondary/30 hover:border-primary/50"
                    }`}
                  >
                    <span className="text-3xl font-bold text-primary">{percent}%</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Resultados */}
          {resultado && (
            <Card className="p-6 bg-secondary/50 border-primary/20 space-y-4">
              <h3 className="text-xl font-semibold text-foreground mb-4">Resultado da Limpeza</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-background/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Valor da Taxa ({percentagemSelecionada}%)</p>
                  <p className="text-2xl font-bold text-accent mt-1">
                    R${" "}
                    {resultado.valorTaxa.toLocaleString("pt-BR", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>

                <div className="p-4 bg-background/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Valor Limpo</p>
                  <p className="text-2xl font-bold text-primary mt-1">
                    R${" "}
                    {resultado.valorLimpo.toLocaleString("pt-BR", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-4 mt-4">
                <h4 className="text-lg font-semibold text-foreground mb-3">Divisão da Taxa</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                    <p className="text-sm text-muted-foreground">Banco ({resultado.percentBanco}%)</p>
                    <p className="text-2xl font-bold text-primary mt-1">
                      R${" "}
                      {resultado.valorBanco.toLocaleString("pt-BR", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg border border-accent/30">
                    <p className="text-sm text-muted-foreground">Atendente ({resultado.percentAtendente}%)</p>
                    <p className="text-2xl font-bold text-accent mt-1">
                      R${" "}
                      {resultado.valorAtendente.toLocaleString("pt-BR", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Botão Registrar */}
          {resultado && (
            <Button
              onClick={handleRegistrar}
              className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={showSuccess}
            >
              {showSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Registrado com Sucesso!
                </>
              ) : (
                "Registrar Limpeza"
              )}
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
