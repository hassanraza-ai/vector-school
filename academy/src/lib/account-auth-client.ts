import { createClient } from "@supabase/supabase-js";

export function createAccountAuth(origin: string, publishableKey: string) {
  return createClient(origin, publishableKey, {
    auth: { flowType: "pkce", detectSessionInUrl: false },
  }).auth;
}
