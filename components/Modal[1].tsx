"use client";
import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";

/** <dialog> bawaan: fokus terkunci dan Esc menutup. Di ponsel tampil sebagai bottom sheet. */
export default function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; d?.close(); opener?.focus({ preventScroll: true }); };
  }, []);
  return (
    <dialog ref={ref} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="relative rounded-t-3xl border-2 border-teal bg-cream pb-[env(safe-area-inset-bottom)] sm:rounded-3xl">
        <div className="wajik rounded-t-[1.35rem]" />
        <button type="button" onClick={onClose} aria-label="Tutup"
          className="absolute right-3 top-7 size-10 rounded-full border-2 border-teal text-xl">×</button>
        <div className="p-6">{children}</div>
      </motion.div>
    </dialog>
  );
}
