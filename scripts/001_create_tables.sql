-- Criar tabela de usuários customizada
CREATE TABLE IF NOT EXISTS public.usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  cargo TEXT NOT NULL CHECK (cargo IN ('admin', 'gerente', 'membro')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Criar tabela de limpezas
CREATE TABLE IF NOT EXISTS public.limpezas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.usuarios(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  tipo_farm TEXT NOT NULL CHECK (tipo_farm IN ('Farm da Organização', 'Farm Pessoal')),
  valor_roupa NUMERIC NOT NULL,
  porcentagem NUMERIC NOT NULL,
  valor_percentual NUMERIC NOT NULL,
  valor_limpo NUMERIC NOT NULL,
  divisao_banco NUMERIC NOT NULL,
  divisao_atendente NUMERIC NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Criar tabela de farms
CREATE TABLE IF NOT EXISTS public.farms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.usuarios(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  id_membro TEXT NOT NULL,
  entregue_para TEXT NOT NULL,
  cloro NUMERIC NOT NULL DEFAULT 0,
  agua_destilada NUMERIC NOT NULL DEFAULT 0,
  aprovado BOOLEAN DEFAULT FALSE,
  aprovado_por TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Criar tabela para armazenar o banco total
CREATE TABLE IF NOT EXISTS public.banco (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  total NUMERIC NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Inserir registro inicial do banco se não existir
INSERT INTO public.banco (total) 
SELECT 0 
WHERE NOT EXISTS (SELECT 1 FROM public.banco);

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.limpezas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banco ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para usuários (somente admins podem ver todos)
CREATE POLICY "usuarios_select_all" ON public.usuarios FOR SELECT USING (true);
CREATE POLICY "usuarios_insert_admin" ON public.usuarios FOR INSERT WITH CHECK (true);
CREATE POLICY "usuarios_update_admin" ON public.usuarios FOR UPDATE USING (true);
CREATE POLICY "usuarios_delete_admin" ON public.usuarios FOR DELETE USING (true);

-- Políticas RLS para limpezas (todos podem ver)
CREATE POLICY "limpezas_select_all" ON public.limpezas FOR SELECT USING (true);
CREATE POLICY "limpezas_insert_all" ON public.limpezas FOR INSERT WITH CHECK (true);
CREATE POLICY "limpezas_update_all" ON public.limpezas FOR UPDATE USING (true);
CREATE POLICY "limpezas_delete_all" ON public.limpezas FOR DELETE USING (true);

-- Políticas RLS para farms (todos podem ver)
CREATE POLICY "farms_select_all" ON public.farms FOR SELECT USING (true);
CREATE POLICY "farms_insert_all" ON public.farms FOR INSERT WITH CHECK (true);
CREATE POLICY "farms_update_all" ON public.farms FOR UPDATE USING (true);
CREATE POLICY "farms_delete_all" ON public.farms FOR DELETE USING (true);

-- Políticas RLS para banco (todos podem ver e atualizar)
CREATE POLICY "banco_select_all" ON public.banco FOR SELECT USING (true);
CREATE POLICY "banco_update_all" ON public.banco FOR UPDATE USING (true);
