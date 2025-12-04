# Guia de Configuração do Supabase

## O que você precisa fazer:

### 1. Executar os Scripts SQL no Supabase

O site já está conectado ao Supabase! Agora você só precisa criar as tabelas.

**Passo a Passo:**

1. Abra o arquivo `scripts/001_create_tables.sql` aqui no v0
2. Copie todo o conteúdo SQL
3. No v0, use a ferramenta de **executar scripts** (você NÃO precisa ir ao dashboard do Supabase)
4. Cole o SQL e execute

OU você pode executar diretamente no v0:
- Clique nos 3 pontinhos no arquivo `scripts/001_create_tables.sql`
- Selecione "Run SQL Script"

### 2. Criar o Usuário Admin Inicial

1. Abra o arquivo `scripts/002_insert_admin.sql`
2. Execute da mesma forma (ferramenta de executar scripts do v0)

Pronto! Seu usuário admin padrão será:
- **Usuário:** Admin
- **Senha:** Admin

### 3. Como funciona o armazenamento

Todos os dados são salvos no Supabase:

- **Tabela `usuarios`**: Armazena todos os usuários (admin, gerentes, membros)
- **Tabela `limpezas`**: Armazena todos os registros de limpeza
- **Tabela `farms`**: Armazena todas as entregas de farm
- **Tabela `banco`**: Armazena o valor total do banco

### 4. Acesso aos dados

- Todos os usuários que fizerem login verão os MESMOS dados
- Os dados ficam salvos permanentemente no Supabase
- Funciona de qualquer lugar do mundo
- Funciona em celular e desktop

### 5. Segurança

O sistema usa Row Level Security (RLS) do Supabase, que garante:
- Apenas usuários autenticados podem acessar os dados
- Os dados estão protegidos contra acesso não autorizado
- Todas as operações são seguras e rastreáveis

### 6. Mobile

O site já está 100% responsivo e funciona perfeitamente em:
- Celulares (iPhone, Android)
- Tablets
- Desktops
- Qualquer tamanho de tela

## Não precisa configurar mais nada!

O Supabase já está integrado via variáveis de ambiente do Vercel. Basta executar os scripts SQL e começar a usar!
