import { NextResponse } from "next/server"
import * as storage from "@/lib/storage"

export async function GET() {
  try {
    const [limpezas, users, farms, bancoTotal] = await Promise.all([
      storage.getRecords(),
      storage.getUsers(),
      storage.getFarms(),
      storage.getBancoTotal(),
    ])

    return NextResponse.json({
      limpezas,
      users,
      farms,
      bancoTotal,
    })
  } catch (error) {
    console.error("[v0] Erro ao buscar dados:", error)
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 })
  }
}
