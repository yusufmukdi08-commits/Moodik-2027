export interface Story {
  id: string;
  name: string;
  destination: string;
  message: string;
  story: string;
  duration: "lt1" | "1to3" | "gt3" | null;
  isDemo: boolean; // true = fictional example, not an applicant
  photoUrl: string | null; // null = placeholder
}
