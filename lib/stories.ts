import type { Story } from "@/types/story";

// Public Data API configuration (not a secret). Production overrides are supported
// through environment variables. Never use a service-role/secret key here.
const defaultUrl = "https://bylbgidmvqnyoifnmryo.supabase.co";
const defaultPublishableKey = "sb_publishable_Rn8kI9CyIF27LxLCC3GWqA_PLBQByVB";

interface StoryRow {
  id: string;
  name: string;
  destination: string;
  message: string;
  story: string;
  photo_url: string | null;
  is_demo: boolean;
}

/** Read published public stories from the online database on every page request. */
export async function getStories(): Promise<Story[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || defaultUrl;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || defaultPublishableKey;
  const endpoint = new URL("/rest/v1/stories", url);
  endpoint.searchParams.set("select", "id,name,destination,message,story,photo_url,is_demo");
  endpoint.searchParams.set("published", "eq.true");
  endpoint.searchParams.set("order", "sort_order.asc,id.asc");
  endpoint.searchParams.set("limit", "100");

  const headers: Record<string, string> = { apikey: key };
  // Legacy anon JWT keys require Authorization; modern publishable keys do not.
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const response = await fetch(endpoint, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`Story API HTTP ${response.status}`);
  const rows: StoryRow[] = await response.json();
  if (!Array.isArray(rows)) throw new Error("Unexpected story API response");
  return rows.map(({ id, name, destination, message, story, photo_url, is_demo }) => ({
    id, name, destination, message, story, photoUrl: photo_url, isDemo: is_demo,
  }));
}
