"use client";
import { useEffect, useState } from "react";
import type { Story } from "@/types/story";
import Avatar from "./Avatar";
import Modal from "./Modal";
import Orbit from "./Orbit";
import StoryCarousel from "./StoryCarousel";

export default function Landing({ stories }: { stories: Story[] }) {
  const [selected, setSelected] = useState<Story | null>(null);
  const [signup, setSignup] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [busy, setBusy] = useState(false);
  const paused = stopped || busy || signup || selected !== null;

  // lepaskan jeda bila modal ditutup
  useEffect(() => { if (!selected && !signup) setBusy(false); }, [selected, signup]);

  const cta = (extra: string) => (
    <button type="button" onClick={() => setSignup(true)}
      className={`rounded-full border-2 border-teal bg-sun px-6 py-3 font-bold shadow-[3px_3px_0_var(--color-teal)] active:translate-y-0.5 ${extra}`}>
      Aku Juga Mau Pulang
    </button>
  );

  return (
    <main className="moodik-frame flex min-h-svh flex-col">
      <div className="moodik-paper halftone flex min-w-0 flex-1 flex-col overflow-hidden pb-24 sm:pb-0">
        <header className="flex items-center justify-between px-4 py-3 sm:px-8">
          <p>
            <span className="block font-display text-3xl leading-none">MOODIK</span>
            <span className="text-sm font-bold">Apa Kabarmu? Pulang gratis bersama Kacamatamoo</span>
          </p>
          {cta("hidden sm:block")}
        </header>

        {/* jeda orbit saat kursor atau fokus berada di foto profil */}
        <div onPointerOver={(e) => setBusy(!!(e.target as Element).closest("button"))}
          onPointerLeave={() => setBusy(false)} onFocus={(e) => { if (e.target.matches(":focus-visible")) setBusy(true); }} onBlur={() => setBusy(false)}
          className="flex min-w-0 flex-1 items-center px-3 py-4 sm:px-6">
          <Orbit stories={stories} paused={paused} onSelect={setSelected} />
        </div>

        <button type="button" onClick={() => setStopped(!stopped)} aria-pressed={stopped}
          className="self-center text-sm font-bold underline">
          {stopped ? "Putar animasi" : "Jeda animasi"}
        </button>
        <StoryCarousel stories={stories} paused={paused} onSelect={setSelected} />
      </div>

      <div className="moodik-mobile-cta fixed z-10 border-t border-teal/20 bg-cream p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        {cta("w-full")}
      </div>

      {selected && (
        <Modal label={`Cerita ${selected.name}`} onClose={() => setSelected(null)}>
          <div className="flex items-center gap-4 pr-10">
            <Avatar story={selected} className="size-20" />
            <div>
              <h2 className="font-display text-3xl">{selected.name}</h2>
              <p className="font-bold">Pulang ke {selected.destination}</p>
              <p className="text-sm">{selected.id}</p>
            </div>
          </div>
          <p className="mt-5 text-lg font-bold">“{selected.message}”</p>
          <p className="mt-3 leading-relaxed">{selected.story}</p>
        </Modal>
      )}
      {signup && (
        <Modal label="Pendaftaran" onClose={() => setSignup(false)}>
          <h2 className="pr-10 font-display text-2xl">Pendaftaran belum dibuka</h2>
          <p className="mt-3">Siapkan dulu alasanmu untuk pulang. Formulir pendaftaran akan tersedia di halaman ini.</p>
        </Modal>
      )}
    </main>
  );
}
