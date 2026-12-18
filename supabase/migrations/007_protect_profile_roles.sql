-- Protect account authorization fields while retaining normal profile editing.
CREATE OR REPLACE FUNCTION public.profile_authorization_unchanged(
  proposed_role text,
  proposed_active boolean
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = (SELECT auth.uid())
      AND role = proposed_role
      AND is_active IS NOT DISTINCT FROM proposed_active
  );
$$;

REVOKE ALL ON FUNCTION public.profile_authorization_unchanged(text, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.profile_authorization_unchanged(text, boolean) TO authenticated;

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
CREATE POLICY "Users can insert their own profile" ON public.users
  FOR INSERT TO authenticated
  WITH CHECK (
    id = (SELECT auth.uid())
    AND role = 'viewer'
    AND is_active IS TRUE
  );

DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()))
  WITH CHECK (
    id = (SELECT auth.uid())
    AND public.profile_authorization_unchanged(role, is_active)
  );
