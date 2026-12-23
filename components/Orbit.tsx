"use client";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, MotionValue } from "motion/react";
import type { Story } from "@/types/story";
import Avatar from "./Avatar";

interface Props { stories: Story[]; paused: boolean; onSelect: (s: Story) => void }

function Ring({ stories, radius, speed, offset, paused, onSelect }: Props & { radius: number; speed: number; offset: number }) {
  const angle = useMotionValue(0);
  const counter: MotionValue<number> = useTransform(angle, (a) => -a);
  const reduce = useReducedMotion();
  useAnimationFrame((_, delta) => {
    if (!paused && !reduce) angle.set((angle.get() + (speed * Math.min(delta, 50)) / 1000) % 360);
  });
  return (
    <motion.div style={{ rotate: angle }} className="pointer-events-none absolute inset-0">
      <div aria-hidden className="absolute rounded-full border-2 border-dashed border-teal/40" style={{ inset: `${50 - radius}%` }} />
      {stories.map((s, i) => {
        const t = ((i / stories.length) * 360 + offset) * (Math.PI / 180);
        return (
          <div key={s.id} className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + radius * Math.cos(t)}%`, top: `${50 + radius * Math.sin(t)}%` }}>
            <motion.button type="button" style={{ rotate: counter }} whileHover={{ scale: 1.18 }}
              onClick={() => onSelect(s)} aria-label={`Baca cerita ${s.name}, pulang ke ${s.destination}`}
              className="pointer-events-auto block rounded-full">
              <Avatar story={s} className="size-9 sm:size-14" />
            </motion.button>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function Orbit(props: Props) {
  const { stories } = props;
  return (
    <div className="relative mx-auto aspect-square w-[min(94vw,max(20rem,62svh),44rem)] max-w-full">
      <Ring {...props} stories={stories.slice(0, 3)} radius={34} speed={7} offset={30} />
      <Ring {...props} stories={stories.slice(3)} radius={47} speed={-4} offset={0} />
      <h1 className="pointer-events-none absolute inset-0 m-auto h-fit w-[48%] text-balance text-center font-display text-[clamp(1.3rem,4.2vmin,2.75rem)] leading-tight">
        Setiap orang punya alasan untuk pulang.
      </h1>
    </div>
  );
}
