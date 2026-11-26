"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { shop } from "@/content/site";
import {
  embedUrl,
  instagramUrl,
  lengthOf,
  posterOf,
  themeId,
  themes,
  videoPath,
  type ThemeId,
  type Video,
} from "@/content/videos";
import { EASE } from "@/lib/motion";

const sorts = [
  { id: "newest", label: "Newest first", compare: (a: Video, b: Video) => b.date.localeCompare(a.date) },
  { id: "oldest", label: "Oldest first", compare: (a: Video, b: Video) => a.date.localeCompare(b.date) },
  { id: "shortest", label: "Shortest first", compare: (a: Video, b: Video) => a.seconds - b.seconds },
  { id: "longest", label: "Longest first", compare: (a: Video, b: Video) => b.seconds - a.seconds },
] as const;

type SortId = (typeof sorts)[number]["id"];

// The chosen theme lives in the address (?theme=cards), so it survives Back and can be shared.
const THEME_EVENT = "video-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

const themeFromUrl = () => themeId(new URLSearchParams(window.location.search).get("theme"));

function setThemeInUrl(id: ThemeId | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("theme", id);
  else url.searchParams.delete("theme");
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(THEME_EVENT));
}

/**
 * A grid of video stills. Each card links to the video's own page; a plain click or tap opens
 * the Instagram post in a pop-up player instead, so the grid loads no Instagram code until
 * someone actually wants to watch. With `controls`, it adds theme filters and a sort menu.
 */
export function VideoGrid({
  videos,
  controls = true,
  headingLevel: Heading = "h2",
}: {
  videos: Video[];
  controls?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const [playing, setPlaying] = useState<Video | null>(null);
  const [sort, setSort] = useState<SortId>("newest");
  const urlTheme = useSyncExternalStore(subscribeToTheme, themeFromUrl, () => null);
  const theme = controls ? urlTheme : null;

  const compare = sorts.find((o) => o.id === sort)!.compare;
  const filtered = theme ? videos.filter((v) => v.themes.includes(theme)) : videos;
  const shown = controls ? [...filtered].sort(compare) : videos;

  // Only offer themes that have at least one video.
  const filters = [
    { id: null, label: "All videos", count: videos.length },
    ...themes
      .map((t) => ({ id: t.id, label: t.label, count: videos.filter((v) => v.themes.includes(t.id)).length }))
      .filter((t) => t.count > 0),
  ];

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Open the dialog once the chosen video is set, and stop the page behind it from scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!playing || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [playing]);

  const close = () => dialogRef.current?.close();

  // A plain click plays the video here. Ctrl/Cmd/Shift-click and middle-click still open its page.
  const play = (v: Video) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setPlaying(v);
  };

  return (
    <>
      {controls && (
        <>
          <div
            role="group"
            aria-label="Filter videos by theme"
            className="-mx-5 mb-6 overflow-x-auto px-5 pb-1 md:mx-0 md:mb-8 md:px-0"
          >
            <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
              {filters.map((f) => {
                const current = f.id === theme;
                return (
                  <li key={f.id ?? "all"}>
                    <button
                      type="button"
                      onClick={() => setThemeInUrl(f.id)}
                      aria-pressed={current}
                      className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-5 text-xs uppercase tracking-[0.18em] transition-colors ${
                        current ? "border-ink bg-ink text-cream" : "border-ink/20 text-ink hover:border-ink"
                      }`}
                    >
                      {f.label}
                      <span className={current ? "text-sand" : "text-muted"}>
                        {f.count}
                        <span className="sr-only"> videos</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5 text-xs uppercase tracking-[0.18em] md:mb-10">
            {/* Also tells screen reader users how many videos the filter left. */}
            <p aria-live="polite" className="text-muted">
              {shown.length} {shown.length === 1 ? "video" : "videos"}
            </p>
            <label className="flex items-center gap-3">
              <span className="text-muted">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortId)}
                className="min-h-11 cursor-pointer appearance-none rounded-full border border-ink/20 bg-transparent bg-[length:10px] bg-[right_1rem_center] bg-no-repeat pl-5 pr-10 uppercase tracking-[0.18em] text-ink hover:border-ink"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23181a2c' stroke-width='1.5'/%3E%3C/svg%3E\")",
                }}
              >
                {sorts.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </>
      )}

      <ul aria-label="Videos" className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
        {shown.map((v, i) => (
          <m.li
            key={v.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: (i % 5) * 0.08, ease: EASE }}
            className="group"
          >
            {/* The still is a big tap target; the title link below is the one keyboards and screen readers use. */}
            <Link
              href={videoPath(v)}
              onClick={play(v)}
              tabIndex={-1}
              aria-hidden
              className="relative block aspect-[9/16] w-full overflow-hidden bg-sand/60"
            >
              <Image
                src={posterOf(v)}
                alt=""
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-ink shadow-lg transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              <span className="absolute bottom-2.5 right-2.5 rounded-full bg-ink/80 px-2 py-0.5 text-[11px] tracking-[0.1em] text-cream">
                {lengthOf(v)}
              </span>
            </Link>

            <Heading className="mt-3 font-serif text-base leading-tight sm:text-lg">
              <Link href={videoPath(v)} onClick={play(v)} className="hover:text-bronze">
                {v.title}
                <span className="sr-only">, play video, {v.seconds} seconds</span>
              </Link>
            </Heading>
            <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-ink-soft">{v.description}</p>
            <p className="mt-1.5 text-xs text-muted">
              {v.medium} · {lengthOf(v)}
            </p>
          </m.li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setPlaying(null)}
        // A click on the dark backdrop lands on the dialog itself; clicks inside land on its children.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        {playing && (
          <div className="flex flex-col items-center gap-2">
            <div className="flex w-[min(400px,calc(100vw-2rem))] items-center justify-between gap-4 text-cream">
              <h2 id={titleId} className="truncate font-serif text-lg">
                {playing.title}
              </h2>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="-mr-3 inline-flex min-h-11 shrink-0 items-center gap-2 px-3 text-xs uppercase tracking-[0.2em] hover:text-gold"
              >
                Close<span aria-hidden>✕</span>
              </button>
            </div>
            <iframe
              key={playing.slug}
              src={embedUrl(playing)}
              title={`${playing.title}, video on Instagram`}
              allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
              allowFullScreen
              className="h-[min(830px,calc(100dvh-8rem))] w-[min(400px,calc(100vw-2rem))] rounded-sm bg-cream"
            />
            <p className="flex flex-wrap justify-center gap-x-6 text-xs uppercase tracking-[0.2em] text-cream">
              <a
                href={instagramUrl(playing)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4 hover:text-gold"
              >
                Watch on Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4 hover:text-gold"
              >
                Follow me<span className="sr-only"> on Instagram (opens in a new tab)</span>
              </a>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
