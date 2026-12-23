// Public project configuration only. Never put a secret/service-role key here.
const defaultUrl = "https://bylbgidmvqnyoifnmryo.supabase.co";
const defaultPublishableKey = "sb_publishable_Rn8kI9CyIF27LxLCC3GWqA_PLBQByVB";
export function getSupabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || defaultUrl,
    key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || defaultPublishableKey,
  };
}
export const adminCookieOptions = {
  name: "moodik-admin-auth",
  path: "/admin",
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};
