-- Inserir usuário admin padrão (senha: Admin)
INSERT INTO public.usuarios (username, password, cargo)
VALUES ('Admin', 'Admin', 'admin')
ON CONFLICT (username) DO NOTHING;
