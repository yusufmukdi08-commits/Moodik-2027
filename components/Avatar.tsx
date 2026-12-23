import type { Story } from "@/types/story";

const tones = ["bg-mint", "bg-sun", "bg-sky"];

/** Foto peserta, atau placeholder siluet bila belum ada foto. */
export default function Avatar({ story, className = "" }: { story: Story; className?: string }) {
  const tone = tones[Number(story.id.slice(-3)) % tones.length];
  return (
    <span className={`block shrink-0 overflow-hidden rounded-full border-[3px] border-teal ${tone} ${className}`}>
      {story.photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={story.photoUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        <svg viewBox="0 0 40 40" aria-hidden className="h-full w-full fill-teal">
          <circle cx="20" cy="16" r="7.5" />
          <path d="M5 40c1-11 8-15 15-15s14 4 15 15z" />
        </svg>
      )}
    </span>
  );
}
