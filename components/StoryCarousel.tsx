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
    <ul ref={track} aria-label="Cerita peserta" className="no-bar relative flex w-full gap-4 overflow-x-auto px-4 py-4"
      onMouseEnter={() => (held.current = true)} onMouseLeave={release}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) held.current = true; }} onBlur={release}
      onTouchStart={() => (held.current = true)} onTouchEnd={release} onTouchCancel={release}
      onWheel={() => (resumeAt.current = performance.now() + 2000)}>
      {[...stories, ...stories].map((s, i) => {
        const copy = i >= stories.length;
        return (
          <li key={`${s.id}-${i}`} aria-hidden={copy || undefined} className="w-64 shrink-0 sm:w-72">
            <button type="button" tabIndex={copy ? -1 : 0} onClick={() => onSelect(s)}
              className="flex h-full w-full flex-col gap-3 rounded-t-[2rem] rounded-b-lg border-2 border-teal bg-white p-4 text-left shadow-[4px_4px_0_var(--color-teal)]">
              <span className="flex items-center gap-3">
                <Avatar story={s} className="size-12" />
                <span>
                  <span className="block font-display text-lg leading-tight">{s.name}</span>
                  <span className="block text-sm">Pulang ke {s.destination}</span>
                </span>
              </span>
              <span className="text-sm font-medium">“{s.message}”</span>
              <span className="mt-auto self-end rounded-full bg-sun px-2 text-xs font-bold">{s.id}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
