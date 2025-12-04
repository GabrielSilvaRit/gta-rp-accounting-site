"use server"

export interface LimpezaRecord {
  id: string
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

export interface User {
  username: string
  password: string
  role: "admin" | "gerente" | "membro"
}

export interface FarmRecord {
  id: string
  userId: string
  username: string
  entregouPara: string
  cloro: number
  aguaDestilada: number
  data: string
  status: "pendente" | "aprovado" | "rejeitado"
  aprovadoPor?: string
}

export interface CartelData {
  limpezas: LimpezaRecord[]
  users: User[]
  farms: FarmRecord[]
  bancoTotal: number
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || ""
const GITHUB_REPO = process.env.GITHUB_REPO || ""
const GITHUB_OWNER = process.env.GITHUB_OWNER || ""
const FILE_PATH = "cartel-data.json"

async function getDataFromGithub(): Promise<{ content: CartelData; sha: string } | null> {
  if (!GITHUB_TOKEN || !GITHUB_REPO || !GITHUB_OWNER) {
    console.log("[v0] GitHub não configurado, retornando dados vazios")
    return null
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`, {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github.v3+json",
      },
      cache: "no-store",
    })

    if (response.ok) {
      const data = await response.json()
      const content = Buffer.from(data.content, "base64").toString("utf-8")
      return { content: JSON.parse(content), sha: data.sha }
    }

    return null
  } catch (error) {
    console.error("[v0] Erro ao buscar arquivo do GitHub:", error)
    return null
  }
}

async function saveDataToGithub(data: CartelData, sha?: string): Promise<boolean> {
  if (!GITHUB_TOKEN || !GITHUB_REPO || !GITHUB_OWNER) {
    console.log("[v0] GitHub não configurado")
    return false
  }

  try {
    const content = Buffer.from(JSON.stringify(data, null, 2)).toString("base64")

    const response = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github.v3+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Update cartel data - ${new Date().toISOString()}`,
        content,
        sha,
      }),
    })

    return response.ok
  } catch (error) {
    console.error("[v0] Erro ao salvar arquivo no GitHub:", error)
    return false
  }
}

async function getFullData(): Promise<CartelData> {
  const file = await getDataFromGithub()
  return (
    file?.content || {
      limpezas: [],
      users: [{ username: "Admin", password: "Admin", role: "admin" }],
      farms: [],
      bancoTotal: 0,
    }
  )
}

// LIMPEZAS
export async function getRecords(): Promise<LimpezaRecord[]> {
  const data = await getFullData()
  return data.limpezas || []
}

export async function saveRecord(record: LimpezaRecord): Promise<boolean> {
  const file = await getDataFromGithub()
  const data = await getFullData()

  data.limpezas.push(record)
  data.bancoTotal += record.valorBanco

  return await saveDataToGithub(data, file?.sha)
}

// USUÁRIOS
export async function getUsers(): Promise<User[]> {
  const data = await getFullData()
  return data.users || []
}

export async function saveUser(user: User): Promise<boolean> {
  const file = await getDataFromGithub()
  const data = await getFullData()

  data.users.push(user)

  return await saveDataToGithub(data, file?.sha)
}

export async function authenticateUser(username: string, password: string): Promise<User | null> {
  const users = await getUsers()
  return users.find((u) => u.username === username && u.password === password) || null
}

// FARMS
export async function getFarms(): Promise<FarmRecord[]> {
  const data = await getFullData()
  return data.farms || []
}

export async function saveFarm(farm: FarmRecord): Promise<boolean> {
  const file = await getDataFromGithub()
  const data = await getFullData()

  data.farms.push(farm)

  return await saveDataToGithub(data, file?.sha)
}

export async function updateFarmStatus(
  farmId: string,
  status: "aprovado" | "rejeitado",
  aprovadoPor: string,
): Promise<boolean> {
  const file = await getDataFromGithub()
  const data = await getFullData()

  const farmIndex = data.farms.findIndex((f) => f.id === farmId)
  if (farmIndex !== -1) {
    data.farms[farmIndex].status = status
    data.farms[farmIndex].aprovadoPor = aprovadoPor
  }

  return await saveDataToGithub(data, file?.sha)
}

// BANCO
export async function getBancoTotal(): Promise<number> {
  const data = await getFullData()
  return data.bancoTotal || 0
}
