CREATE TABLE public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  corretora text NOT NULL,
  vidas text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.demo_requests TO anon, authenticated;
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can submit" ON public.demo_requests FOR INSERT TO anon, authenticated
WITH CHECK (length(nome) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 255 AND length(whatsapp) BETWEEN 8 AND 30 AND length(corretora) BETWEEN 1 AND 200 AND length(vidas) BETWEEN 1 AND 50);