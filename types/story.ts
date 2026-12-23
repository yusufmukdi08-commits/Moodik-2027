export interface Story {
  id: string;
  name: string;
  destination: string;
  message: string;
  story: string;
  photoUrl: string | null; // null = placeholder
}
