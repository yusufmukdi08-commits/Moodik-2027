import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { adminCookieOptions, getSupabaseConfig } from "./config";

export async function createAdminClient() {
  const store = await cookies();
  const { url, key } = getSupabaseConfig();
  return createServerClient(url, key, {
    cookieOptions: adminCookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) {
        try { values.forEach(({ name, value, options }) => store.set(name, value, options)); }
        catch { /* Server components cannot write; middleware refreshes before rendering. */ }
      },
    },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}

export async function adminMembership(client: Awaited<ReturnType<typeof createAdminClient>>, userId: string) {
  const { data, error } = await client.from("admin_users").select("user_id").eq("user_id", userId).maybeSingle();
  return !error && data?.user_id === userId;
}
