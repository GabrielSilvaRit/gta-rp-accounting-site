import { NextResponse } from "next/server"
import { saveFarm, updateFarmStatus, type FarmRecord } from "@/lib/storage"

export async function POST(request: Request) {
  try {
    const { action, farm, farmId, status, aprovadoPor } = await request.json()

    if (action === "create") {
      const success = await saveFarm(farm as FarmRecord)
      if (success) {
        return NextResponse.json({ success: true })
      }
      return NextResponse.json({ error: "Erro ao salvar farm" }, { status: 500 })
    }

    if (action === "updateStatus") {
      const success = await updateFarmStatus(farmId, status, aprovadoPor)
      if (success) {
        return NextResponse.json({ success: true })
      }
      return NextResponse.json({ error: "Erro ao atualizar status" }, { status: 500 })
    }

    return NextResponse.json({ error: "Ação inválida" }, { status: 400 })
  } catch (error) {
    console.error("[v0] Erro na operação de farm:", error)
    return NextResponse.json({ error: "Erro ao processar requisição" }, { status: 500 })
  }
}
