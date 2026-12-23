import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./config";
export function createPublicClient() {
  const { url, key } = getSupabaseConfig();
  return createClient(url, key, {auth:{persistSession:false,autoRefreshToken:false},
    global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})}});
}
