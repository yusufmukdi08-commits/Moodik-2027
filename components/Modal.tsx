"use client";
import { motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef } from "react";

type ModalVariant = "story" | "signup";

interface Props {
  label: string;
  variant: ModalVariant;
  onClose: () => void;
  children: React.ReactNode;
}

/** Native dialog keeps focus contained, supports Escape and restores the opener. */
export default function Modal({ label, variant, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const d = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (d && !d.open) d.showModal();
    // Focus the card first instead of drawing a focus ring on the close button.
    panel.current?.focus({ preventScroll: true });
    return () => { d?.close(); opener?.focus({ preventScroll: true }); };
  }, []);

  return (
    <dialog ref={ref} className={`moodik-dialog moodik-dialog--${variant}`} aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div ref={panel} tabIndex={-1}
        initial={reducedMotion ? false : variant === "story" ? { opacity: 0, scale: 0.96 } : { opacity: 0, y: 48 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="moodik-dialog-frame">
        <div className="moodik-dialog-paper">
          <button type="button" onClick={onClose} aria-label="Tutup" className="moodik-dialog-close" />
          <div className="moodik-dialog-content">{children}</div>
        </div>
      </motion.div>
    </dialog>
  );
}
