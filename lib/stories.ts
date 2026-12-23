import type { Story } from "@/types/story";

import { getSupabaseConfig } from "@/lib/supabase/config";

interface StoryRow {
  id: string;
  name: string;
  destination: string;
  message: string;
  story: string;
  photo_url: string | null;
  is_demo: boolean;
  duration: Story["duration"];
}

/** Read published public stories from the online database on every page request. */
export async function getStories(): Promise<Story[]> {
  const { url, key } = getSupabaseConfig();
  const endpoint = new URL("/rest/v1/stories", url);
  endpoint.searchParams.set("select", "id,name,destination,message,story,photo_url,is_demo,duration");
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
  return rows.map(({ id, name, destination, message, story, photo_url, is_demo, duration }) => ({
    id, name, destination, message, story, photoUrl: photo_url, isDemo: is_demo, duration,
  }));
}
