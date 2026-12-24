"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const DISMISSED_KEY = "threej-chrome-extension-prompt-dismissed-v1";

type ChromeExtensionPromptProps = {
  installHref: string;
  opensNewTab: boolean;
};

export function ChromeExtensionPrompt({ installHref, opensNewTab }: ChromeExtensionPromptProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const isChromium = /Chrome|Chromium|Edg/i.test(navigator.userAgent);
      const dismissed = window.localStorage.getItem(DISMISSED_KEY) === "true";

      setVisible(isChromium && !isMobile && !dismissed);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Install the Threej Games Chrome extension"
      className="fixed bottom-4 left-4 z-40 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-cyan-300/25 bg-slate-950/95 p-4 shadow-2xl shadow-black/50 backdrop-blur sm:bottom-5 sm:left-5"
    >
      <button
        type="button"
        onClick={() => {
          window.localStorage.setItem(DISMISSED_KEY, "true");
          setVisible(false);
        }}
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-800 hover:text-white"
        aria-label="Dismiss extension suggestion"
      >
        <span aria-hidden="true" className="text-xl leading-none">&times;</span>
      </button>

      <div className="flex gap-3 pr-8">
        <Image
          src="/chrome-extension/icon-128.png"
          alt=""
          width={52}
          height={52}
          className="h-13 w-13 rounded-xl shadow-lg shadow-cyan-950/40"
        />
        <div>
          <p className="text-sm font-black text-white">Threej Games in your toolbar</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Search, favorite, and launch games without opening the catalog first.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Link
          href={installHref}
          target={opensNewTab ? "_blank" : undefined}
          rel={opensNewTab ? "noopener noreferrer" : undefined}
          className="inline-flex flex-1 items-center justify-center rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
        >
          Install extension
        </Link>
        <button
          type="button"
          onClick={() => {
            window.localStorage.setItem(DISMISSED_KEY, "true");
            setVisible(false);
          }}
          className="px-2 py-2 text-xs font-semibold text-slate-400 transition hover:text-white"
        >
          Not now
        </button>
      </div>
    </aside>
  );
}
