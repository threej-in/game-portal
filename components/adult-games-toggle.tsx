"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type AdultGamesToggleProps = {
  showAdult: boolean;
  showHref: string;
  hideHref: string;
};

export function AdultGamesToggle({ showAdult, showHref, hideHref }: AdultGamesToggleProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const confirmButtonRef = useRef<HTMLButtonElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!confirmOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    confirmButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setConfirmOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [confirmOpen]);

  if (showAdult) {
    return (
      <Link
        href={hideHref}
        className="inline-flex items-center gap-2 rounded-full border border-red-400/70 bg-red-950/80 px-3 py-2 text-xs font-semibold text-red-100 transition hover:bg-red-900"
        aria-label="Hide games rated 18 plus"
      >
        <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" />
        18+ shown
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-red-500/60 hover:text-red-100"
        aria-haspopup="dialog"
        aria-expanded={confirmOpen}
      >
        <span className="h-2 w-2 rounded-full bg-slate-600" aria-hidden="true" />
        Show 18+
      </button>

      {confirmOpen ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setConfirmOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="adult-confirmation-title"
            aria-describedby="adult-confirmation-description"
            className="w-full max-w-md rounded-3xl border border-red-400/30 bg-slate-950 p-6 shadow-2xl shadow-black/70 sm:p-7"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-red-400/40 bg-red-950 text-lg font-black text-red-100">
              18+
            </div>
            <h2 id="adult-confirmation-title" className="mt-5 text-2xl font-bold text-white">
              Adults-only games
            </h2>
            <p id="adult-confirmation-description" className="mt-3 text-sm leading-6 text-slate-300">
              These external games may contain casino-style themes or other mature content. Confirm that you are at least 18 years old and legally allowed to access this content in your location.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                ref={confirmButtonRef}
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  router.push(showHref);
                }}
                className="rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                I am 18 or older
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-bold text-slate-200 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              >
                Cancel
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
