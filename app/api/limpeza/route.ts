import { NextResponse } from "next/server"
import { saveRecord, type LimpezaRecord } from "@/lib/storage"

export async function POST(request: Request) {
  try {
    const record: LimpezaRecord = await request.json()
    const success = await saveRecord(record)

    if (success) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "Erro ao salvar registro" }, { status: 500 })
  } catch (error) {
    console.error("[v0] Erro ao salvar limpeza:", error)
    return NextResponse.json({ error: "Erro ao salvar registro" }, { status: 500 })
  }
}
