"use client";

import { useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import SmartImage from "./SmartImage";

export default function ImagePreview({ src, label }: { src: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="absolute inset-0 flex items-end justify-end p-3 focus-visible:-outline-offset-4"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${label}`}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <span className="grid size-10 place-items-center rounded-full border border-steel-200 bg-white text-ink shadow-sm hover:bg-brand-light">
          <ZoomIn size={18} />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        className="m-auto w-[92vw] max-w-5xl overflow-hidden rounded-2xl bg-white text-ink shadow-2xl backdrop:bg-ink/75"
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex items-center justify-between gap-3 p-3 pl-5">
          <span className="font-semibold">{label}</span>
          <button type="button" aria-label="Close preview" className="grid size-10 shrink-0 place-items-center rounded-full bg-steel-50 hover:bg-steel-100" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {open && <SmartImage src={src} alt={label} sizes="92vw" className="h-[70dvh] w-full object-contain!" />}
      </dialog>
    </>
  );
}
