export interface Story {
  id: string;
  name: string;
  destination: string;
  message: string;
  story: string;
  isDemo: boolean; // true = fictional example, not an applicant
  photoUrl: string | null; // null = placeholder
}
