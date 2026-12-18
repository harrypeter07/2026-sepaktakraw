CREATE TABLE IF NOT EXISTS public.district_associations (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  district text NOT NULL UNIQUE CHECK (length(trim(district)) > 0),
  name text NOT NULL CHECK (length(trim(name)) > 0),
  region text NOT NULL DEFAULT '',
  logo text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  president text NOT NULL DEFAULT '',
  secretary text NOT NULL DEFAULT '',
  treasurer text NOT NULL DEFAULT '',
  legacy_status text NOT NULL DEFAULT '',
  listed_in_affiliation_register boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.district_associations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read district directory" ON public.district_associations;
CREATE POLICY "Public read district directory" ON public.district_associations FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins manage district directory" ON public.district_associations;
CREATE POLICY "Admins manage district directory" ON public.district_associations FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
