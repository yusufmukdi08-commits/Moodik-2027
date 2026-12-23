"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { durationLabel } from "@/lib/registration";
import type { Story } from "@/types/story";
import Avatar from "./Avatar";
import Modal from "./Modal";
import Orbit from "./Orbit";
import StoryCarousel from "./StoryCarousel";

export default function Landing({ stories, storiesUnavailable = false }: { stories: Story[]; storiesUnavailable?: boolean }) {
  const [selected, setSelected] = useState<Story | null>(null);
  const [stopped, setStopped] = useState(false);
  const [busy, setBusy] = useState(false);
  const paused = stopped || busy || selected !== null;

  // lepaskan jeda bila modal ditutup
  useEffect(() => { if (!selected) setBusy(false); }, [selected]);

  const cta = (extra: string) => (
    <Link href="/daftar"
      className={`moodik-cta rounded-full border-2 border-teal bg-sun font-bold shadow-[3px_3px_0_var(--color-teal)] active:translate-y-0.5 ${extra}`}>
      Aku Juga Mau Pulang
    </Link>
  );

  return (
    <main className="moodik-frame flex flex-col">
      <div className="moodik-paper flex-1">
        <header className="moodik-header flex items-center justify-between">
          <div className="moodik-brand min-w-0">
            <Image src="/moodik-logo.webp" alt="Moodik — Apa Kabarmu?" width={700} height={395} className="moodik-logo" priority unoptimized />
          </div>
          {cta("moodik-desktop-cta")}
        </header>

        {/* jeda orbit saat kursor atau fokus berada di foto profil */}
        <div onPointerOver={(e) => setBusy(!!(e.target as Element).closest("button"))}
          onPointerLeave={() => setBusy(false)} onFocus={(e) => { if (e.target.matches(":focus-visible")) setBusy(true); }} onBlur={() => setBusy(false)}
          className="moodik-orbit-stage">
          <Orbit stories={stories} paused={paused} onSelect={setSelected} />
        </div>

        <button type="button" onClick={() => setStopped(!stopped)} aria-pressed={stopped}
          className="moodik-pause font-bold underline">
          {stopped ? "Putar animasi" : "Jeda animasi"}
        </button>
        {stories.length > 0 ? (
          <StoryCarousel stories={stories} paused={paused} onSelect={setSelected} />
        ) : (
          <div className="moodik-story-track flex items-center justify-center text-center" role="status">
            <p>{storiesUnavailable ? "Cerita belum dapat dimuat. Coba muat ulang." : "Belum ada cerita yang ditampilkan."}</p>
          </div>
        )}

        <div className="moodik-mobile-cta">
          {cta("w-full")}
        </div>
      </div>

      {selected && (
        <Modal variant="story" label={`Cerita ${selected.name}`} onClose={() => setSelected(null)}>
          <div className="moodik-story-profile">
            <Avatar story={selected} className="moodik-modal-avatar" />
            <div className="min-w-0">
              <h2 className="moodik-story-title font-display">{selected.name}</h2>
              <p className="moodik-story-destination">Pulang ke {selected.destination}</p>
              <span className="moodik-story-id">{selected.id}{selected.isDemo && " · Contoh cerita"}</span>
            </div>
          </div>
          <div className="moodik-story-copy">
            <p className="moodik-story-quote">“{selected.message}”</p>
            <p className="moodik-story-detail">{selected.story}</p>
            {selected.duration && <div className="moodik-story-duration"><span>Terakhir kali pulang</span><strong>{durationLabel(selected.duration)} yang lalu</strong></div>}
          </div>
        </Modal>
      )}
    </main>
  );
}
