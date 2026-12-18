CREATE TABLE IF NOT EXISTS public.district_podium_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season text NOT NULL CHECK (season ~ '^20[0-9]{2}-[0-9]{2}$'),
  event text NOT NULL CHECK (length(trim(event)) > 0),
  category text NOT NULL CHECK (length(trim(category)) > 0),
  district text NOT NULL CHECK (length(trim(district)) > 0),
  placement smallint NOT NULL CHECK (placement BETWEEN 1 AND 3),
  rank_note text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (season, event, category, placement, district)
);

CREATE TABLE IF NOT EXISTS public.district_participation_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  district text NOT NULL CHECK (length(trim(district)) > 0),
  season text NOT NULL CHECK (season ~ '^20[0-9]{2}-[0-9]{2}$'),
  senior_men integer NOT NULL CHECK (senior_men >= 0),
  senior_women integer NOT NULL CHECK (senior_women >= 0),
  junior_boys integer NOT NULL CHECK (junior_boys >= 0),
  junior_girls integer NOT NULL CHECK (junior_girls >= 0),
  sub_junior_boys integer NOT NULL CHECK (sub_junior_boys >= 0),
  sub_junior_girls integer NOT NULL CHECK (sub_junior_girls >= 0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (district, season)
);

ALTER TABLE public.district_podium_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.district_participation_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read podium results" ON public.district_podium_results;
CREATE POLICY "Public read podium results" ON public.district_podium_results FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins manage podium results" ON public.district_podium_results;
CREATE POLICY "Admins manage podium results" ON public.district_podium_results FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "Public read participation records" ON public.district_participation_records;
CREATE POLICY "Public read participation records" ON public.district_participation_records FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins manage participation records" ON public.district_participation_records;
CREATE POLICY "Admins manage participation records" ON public.district_participation_records FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
