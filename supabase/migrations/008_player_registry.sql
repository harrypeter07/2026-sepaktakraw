ALTER TABLE public.players
  ADD COLUMN IF NOT EXISTS registry_data jsonb
    CHECK (registry_data IS NULL OR jsonb_typeof(registry_data) = 'object');
COMMENT ON COLUMN public.players.registry_data IS
  'Public athlete registration details, including URN and verified NDSTA local registration code.';
