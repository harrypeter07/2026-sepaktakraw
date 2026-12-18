-- Tournament entry relationships are public competition information.
DROP POLICY IF EXISTS "Anyone can view tournament team entries" ON public.tournament_teams;
CREATE POLICY "Anyone can view tournament team entries" ON public.tournament_teams FOR SELECT USING (true);
