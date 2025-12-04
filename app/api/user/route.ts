import { NextResponse } from "next/server"
import { saveUser, authenticateUser, type User } from "@/lib/storage"

export async function POST(request: Request) {
  try {
    const { action, username, password, role } = await request.json()

    if (action === "login") {
      const user = await authenticateUser(username, password)
      if (user) {
        return NextResponse.json({ success: true, user })
      }
      return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 })
    }

    if (action === "create") {
      const newUser: User = { username, password, role }
      const success = await saveUser(newUser)
      if (success) {
        return NextResponse.json({ success: true })
      }
      return NextResponse.json({ error: "Erro ao criar usuário" }, { status: 500 })
    }

    return NextResponse.json({ error: "Ação inválida" }, { status: 400 })
  } catch (error) {
    console.error("[v0] Erro na operação de usuário:", error)
    return NextResponse.json({ error: "Erro ao processar requisição" }, { status: 500 })
  }
}
