# Configuração do GitHub para Armazenamento de Dados

Este sistema usa o GitHub como banco de dados para persistir todos os dados do Cartel permanentemente.

## Como Funciona

O sistema cria um arquivo `cartel-data.json` no seu repositório GitHub que armazena:
- Registros de limpeza
- Usuários e suas permissões
- Registros de farm
- Saldo total do banco

Toda vez que um dado é salvo, o sistema atualiza este arquivo via GitHub API.

## Configuração no Vercel

### 1. Criar Personal Access Token no GitHub

1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token" → "Generate new token (classic)"
3. Dê um nome (ex: "Cartel Data Storage")
4. Marque as permissões:
   - ✅ **repo** (acesso completo aos repositórios)
5. Clique em "Generate token"
6. **COPIE O TOKEN** (você não conseguirá ver novamente!)

### 2. Criar Repositório para Armazenar Dados

1. Crie um novo repositório no GitHub (pode ser privado)
2. Nome sugerido: `cartel-data-storage`
3. Deixe vazio (não adicione README, .gitignore, etc)

### 3. Configurar Variáveis de Ambiente no Vercel

No seu projeto no Vercel, adicione estas variáveis:

\`\`\`
GITHUB_TOKEN=ghp_seu_token_aqui
GITHUB_OWNER=seu_usuario_github
GITHUB_REPO=cartel-data-storage
\`\`\`

**Exemplo:**
\`\`\`
GITHUB_TOKEN=ghp_abc123xyz789
GITHUB_OWNER=joaosilva
GITHUB_REPO=cartel-data-storage
\`\`\`

### 4. Fazer Redeploy

Após adicionar as variáveis, faça um novo deploy do projeto no Vercel.

## Testando

1. Faça login no sistema
2. Registre uma limpeza
3. Acesse seu repositório GitHub
4. Você verá o arquivo `cartel-data.json` com todos os dados!

## Segurança

- Use um repositório **privado** para manter os dados seguros
- Nunca compartilhe seu GITHUB_TOKEN
- O token tem acesso apenas aos seus repositórios, não de outras pessoas

## Benefícios

✅ Dados nunca são perdidos
✅ Histórico completo de mudanças via commits do Git
✅ Backup automático
✅ Pode acessar/editar dados manualmente pelo GitHub se necessário
✅ Grátis (sem custos de banco de dados)
