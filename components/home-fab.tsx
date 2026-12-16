"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";

type OpenPanel = "search" | "feedback" | null;
type FeedbackStatus = "idle" | "sending" | "sent" | "error";

export function HomeFab() {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [feedbackStatus, setFeedbackStatus] = useState<FeedbackStatus>("idle");
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!openPanel || !panelRef.current) return;
      if ((event.target as Element).closest("[data-home-fab-controls]")) return;
      if (!panelRef.current.contains(event.target as Node)) {
        setOpenPanel(null);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openPanel]);

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedbackStatus("sending");

    try {
      const form = event.currentTarget;
      const response = await fetch("/api/feedback", {
        method: "POST",
        body: new FormData(form),
      });

      if (!response.ok) throw new Error("Feedback request failed");

      form.reset();
      setFeedbackStatus("sent");
    } catch {
      setFeedbackStatus("error");
    }
  }

  return (
    <>
      {openPanel === "search" ? (
        <div
          ref={panelRef}
          className="fixed bottom-56 right-4 z-40 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-slate-700 bg-slate-950/95 p-3 shadow-2xl shadow-black/50 backdrop-blur sm:right-5"
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Search
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Find games by title, tag, or genre.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenPanel(null)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition hover:bg-slate-800"
              aria-label="Close search"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.41 4.29 19.7 2.88 18.29 9.17 12 2.88 5.71 4.29 4.3l6.3 6.29 6.29-6.29z" />
              </svg>
            </button>
          </div>
          <form action="/games" method="get" className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              autoFocus
              type="text"
              name="q"
              placeholder="Search games..."
              className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-400"
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>
      ) : null}

      {openPanel === "feedback" ? (
        <div
          ref={panelRef}
          className="fixed bottom-56 right-4 z-40 max-h-[calc(100vh-15rem)] w-[min(390px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-amber-300/20 bg-slate-950/95 p-4 shadow-2xl shadow-black/50 backdrop-blur sm:right-5"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
                Suggestions &amp; Feedback
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Share an idea, report a problem, or tell us what could be better.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenPanel(null)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition hover:bg-slate-800"
              aria-label="Close feedback box"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.41 4.29 19.7 2.88 18.29 9.17 12 2.88 5.71 4.29 4.3l6.3 6.29 6.29-6.29z" />
              </svg>
            </button>
          </div>

          {feedbackStatus === "sent" ? (
            <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm text-emerald-100">
              Thanks. Your feedback was sent successfully.
              <button
                type="button"
                onClick={() => setFeedbackStatus("idle")}
                className="mt-3 block font-semibold text-emerald-300 hover:text-emerald-200"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submitFeedback} className="grid gap-3">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-200">Feedback type</span>
                <select
                  name="feedbackType"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-amber-300"
                  defaultValue="Suggestion"
                >
                  <option>Suggestion</option>
                  <option>Bug report</option>
                  <option>General feedback</option>
                </select>
              </label>

              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-200">Your message</span>
                <textarea
                  name="message"
                  required
                  maxLength={2000}
                  rows={5}
                  placeholder="What should we add, fix, or improve?"
                  className="resize-y rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-amber-300"
                />
              </label>

              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-200">Name or contact</span>
                <input
                  name="contact"
                  type="text"
                  maxLength={200}
                  placeholder="Optional"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-amber-300"
                />
              </label>

              <input name="company" type="text" tabIndex={-1} autoComplete="off" className="hidden" />

              {feedbackStatus === "error" ? (
                <p className="rounded-xl border border-rose-400/25 bg-rose-400/10 px-3 py-2 text-xs text-rose-200">
                  Feedback could not be sent. Check the message and try again.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={feedbackStatus === "sending"}
                className="btn bg-amber-400 text-slate-950 hover:bg-amber-300 disabled:cursor-wait disabled:opacity-60"
              >
                {feedbackStatus === "sending" ? "Sending..." : "Send Feedback"}
              </button>
            </form>
          )}
        </div>
      ) : null}

      <div data-home-fab-controls className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
        <Link
          href="/suggest-game"
          aria-label="Suggest a game"
          className="group inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-500 text-white shadow-xl shadow-black/40 transition hover:scale-105 hover:bg-emerald-400"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M19 11H13V5h-2v6H5v2h6v6h2v-6h6z" />
          </svg>
          <span className="pointer-events-none absolute right-16 hidden rounded-full border border-slate-700 bg-slate-950/95 px-3 py-1 text-xs font-medium text-slate-200 shadow-lg group-hover:block">
            Suggest a game
          </span>
        </Link>

        <button
          type="button"
          onClick={() => {
            setOpenPanel((value) => (value === "feedback" ? null : "feedback"));
            setFeedbackStatus("idle");
          }}
          aria-label="Open suggestions and feedback"
          aria-expanded={openPanel === "feedback"}
          className="group inline-flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/30 bg-amber-400 text-slate-950 shadow-xl shadow-black/40 transition hover:scale-105 hover:bg-amber-300"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 5v2h12V8H6Zm0 4v2h8v-2H6Z" />
          </svg>
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full border border-slate-700 bg-slate-950/95 px-3 py-1 text-xs font-medium text-slate-200 shadow-lg group-hover:block">
            Suggestions &amp; feedback
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpenPanel((value) => (value === "search" ? null : "search"))}
          aria-label="Open game search"
          aria-expanded={openPanel === "search"}
          className="group inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-500 text-slate-950 shadow-xl shadow-black/40 transition hover:scale-105 hover:bg-cyan-400"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M10 2a8 8 0 1 0 4.9 14.32l5.39 5.38 1.41-1.41-5.38-5.39A8 8 0 0 0 10 2Zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z" />
          </svg>
          <span className="pointer-events-none absolute right-16 hidden rounded-full border border-slate-700 bg-slate-950/95 px-3 py-1 text-xs font-medium text-slate-200 shadow-lg group-hover:block">
            Search games
          </span>
        </button>
      </div>
    </>
  );
}
