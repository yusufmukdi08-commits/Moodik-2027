"use client";
import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { Story } from "@/types/story";
import Avatar from "./Avatar";

interface Props { stories: Story[]; paused: boolean; onSelect: (s: Story) => void }

export default function StoryCarousel({ stories, paused, onSelect }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const pos = useRef(1);
  const held = useRef(false);
  const resumeAt = useRef(0);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    const el = track.current;
    if (!el || el.children.length <= stories.length) return;
    const half = (el.children[stories.length] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const auto = !paused && !reduce && !held.current && performance.now() > resumeAt.current;
    pos.current = auto ? pos.current + (Math.min(delta, 50) * 30) / 1000 : el.scrollLeft;
    // putaran tak berujung: daftar digandakan, lompat setengah tanpa terlihat
    if (pos.current >= half) pos.current -= half;
    else if (pos.current <= 0) pos.current += half;
    else if (!auto) return;
    el.scrollLeft = pos.current;
  });

  const release = () => { held.current = false; resumeAt.current = performance.now() + 2000; };

  return (
    <ul ref={track} aria-label="Cerita pulang" className="moodik-story-track no-bar relative flex"
      onMouseEnter={() => (held.current = true)} onMouseLeave={release}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) held.current = true; }} onBlur={release}
      onTouchStart={() => (held.current = true)} onTouchEnd={release} onTouchCancel={release}
      onWheel={() => (resumeAt.current = performance.now() + 2000)}>
      {[...stories, ...stories].map((s, i) => {
        const copy = i >= stories.length;
        return (
          <li key={`${s.id}-${i}`} aria-hidden={copy || undefined} className="moodik-story-item shrink-0">
            <button type="button" tabIndex={copy ? -1 : 0} onClick={() => onSelect(s)}
              className="moodik-story-card flex h-full w-full flex-col border-2 border-teal bg-white text-left shadow-[4px_4px_0_var(--color-teal)]">
              <span className="flex min-w-0 items-center gap-2">
                <Avatar story={s} className="moodik-card-avatar" />
                <span className="min-w-0">
                  <span className="moodik-card-name block truncate font-display leading-tight">{s.name}</span>
                  <span className="moodik-card-text block truncate">Pulang ke {s.destination}</span>
                </span>
              </span>
              <span className="moodik-card-copy min-h-0"><span className="moodik-card-text line-clamp-2 font-medium">“{s.message}”</span><span className="moodik-card-excerpt line-clamp-2">{s.story}</span></span>
              <span className="moodik-card-id mt-auto self-end rounded-full bg-sun px-2 font-bold">{s.id}{s.isDemo && " · Contoh"}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
