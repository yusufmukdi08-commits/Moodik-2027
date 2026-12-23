import Landing from "@/components/Landing";
import { getStories } from "@/lib/stories";

export default async function Page() {
  return <Landing stories={await getStories()} />;
}
