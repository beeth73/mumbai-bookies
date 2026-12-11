import { createClient } from '@supabase/supabase-js';

// Server-side Supabase client (service role). Never send this key to the browser.
export const sb = createClient(
  (process.env.SUPABASE_URL || '').trim(),
  (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(),
);
