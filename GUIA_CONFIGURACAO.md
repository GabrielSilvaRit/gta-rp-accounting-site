# 🔧 Guia de Configuração - Site Cartel

## Como o Sistema Funciona

O site armazena todos os dados (usuários, limpezas, farms, banco total) em um arquivo JSON no GitHub. Cada vez que alguém adiciona uma limpeza, cria um usuário ou registra um farm, o sistema atualiza automaticamente esse arquivo no GitHub.

**Vantagens:**
- ✅ Dados permanentes e seguros
- ✅ Sem custo de banco de dados
- ✅ Todos os usuários veem os mesmos dados em tempo real
- ✅ Histórico completo no GitHub

---

## 📋 Passo a Passo para Configurar

### 1️⃣ Criar um Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Configure o repositório:
   - **Nome:** `cartel-dados` (ou qualquer nome que preferir)
   - **Visibilidade:** Escolha **Private** (recomendado para segurança)
   - **NÃO** marque "Initialize this repository with a README"
5. Clique em **"Create repository"**

> 💡 **Anote o nome do repositório!** Você vai precisar dele no passo 3.

---

### 2️⃣ Gerar Token de Acesso do GitHub

1. Acesse: [github.com/settings/tokens](https://github.com/settings/tokens)
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Configure o token:
   - **Note:** `Cartel Site Token`
   - **Expiration:** Selecione **"No expiration"** (sem expiração)
   - **Permissões:** Marque apenas **`repo`** (acesso completo aos repositórios)
4. Role até o final e clique em **"Generate token"**
5. **IMPORTANTE:** Copie o token gerado e guarde em um local seguro!
   - Exemplo: `ghp_AbC123XyZ...` (ele só aparece uma vez!)

---

### 3️⃣ Configurar Variáveis no Vercel

1. Acesse o [dashboard da Vercel](https://vercel.com/dashboard)
2. Selecione o projeto do site Cartel
3. Vá em **Settings** → **Environment Variables**
4. Adicione as 3 variáveis abaixo (clique em **"Add New"** para cada uma):

#### Variável 1: GITHUB_TOKEN
- **Key:** `GITHUB_TOKEN`
- **Value:** Cole o token que você gerou no passo 2
- **Environment:** Marque todas (Production, Preview, Development)

#### Variável 2: GITHUB_OWNER
- **Key:** `GITHUB_OWNER`
- **Value:** Seu nome de usuário do GitHub (exemplo: `seuusuario`)
- **Environment:** Marque todas (Production, Preview, Development)

#### Variável 3: GITHUB_REPO
- **Key:** `GITHUB_REPO`
- **Value:** Nome do repositório criado no passo 1 (exemplo: `cartel-dados`)
- **Environment:** Marque todas (Production, Preview, Development)

5. Clique em **"Save"** em cada variável

---

### 4️⃣ Redesenhar o Projeto no Vercel

Após adicionar as variáveis, você precisa fazer um novo deploy:

1. No dashboard do Vercel, vá em **"Deployments"**
2. Clique nos **"..."** do último deploy
3. Selecione **"Redeploy"**
4. Aguarde o deploy finalizar (1-2 minutos)

---

## ✅ Pronto! Como Testar

1. Acesse seu site na URL do Vercel
2. Faça login com: **Admin** / **Admin**
3. Crie um novo usuário ou registre uma limpeza
4. Vá ao seu repositório GitHub (`github.com/seuusuario/cartel-dados`)
5. Você verá o arquivo `cartel-data.json` com todos os dados!

---

## 🔍 Verificar se Está Funcionando

### O que deve acontecer:
- Quando você cria um usuário → arquivo `cartel-data.json` é atualizado no GitHub
- Quando registra uma limpeza → o banco total é atualizado e salvo
- Quando adiciona um farm → tudo é salvo no GitHub
- Todos os usuários veem os mesmos dados em tempo real

### Se der erro:
1. Verifique se as 3 variáveis estão corretas (sem espaços extras)
2. Confirme que o token tem permissão `repo`
3. Verifique se o nome do usuário e repositório estão corretos
4. Faça um novo redeploy no Vercel

---

## 📊 Estrutura do Arquivo JSON no GitHub

O arquivo `cartel-data.json` salvo no GitHub terá essa estrutura:

\`\`\`json
{
  "limpezas": [
    {
      "id": "abc123",
      "tipoFarm": "organizacao",
      "valorRoupa": 5000000,
      "porcentagem": 30,
      "username": "Admin",
      ...
    }
  ],
  "users": [
    {
      "username": "Admin",
      "password": "Admin",
      "role": "admin"
    }
  ],
  "farms": [
    {
      "id": "xyz789",
      "username": "Jogador1",
      "cloro": 1500,
      "aguaDestilada": 1500,
      ...
    }
  ],
  "bancoTotal": 15000000
}
\`\`\`

---

## 🚀 Resumo

1. ✅ Criar repositório GitHub privado
2. ✅ Gerar token com permissão `repo`
3. ✅ Adicionar 3 variáveis no Vercel (GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO)
4. ✅ Fazer redeploy no Vercel
5. ✅ Testar criando usuário/limpeza

**Pronto!** Seus dados agora ficam salvos permanentemente no GitHub! 🎉
