import Landing from "@/components/Landing";
import { getStories } from "@/lib/stories";
import type { Story } from "@/types/story";

export const dynamic = "force-dynamic";

export default async function Page() {
  let stories: Story[] = [];
  let unavailable = false;
  try {
    stories = await getStories();
  } catch (error) {
    console.error("Unable to load public stories:", error instanceof Error ? error.message : "unknown error");
    unavailable = true;
  }
  return <Landing stories={stories} storiesUnavailable={unavailable} />;
}
