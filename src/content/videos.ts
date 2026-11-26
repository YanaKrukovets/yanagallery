// Short "paint with me" videos, shown on /paint-with-me. Each one lives on Instagram; the
// page shows a still from the video and plays the Instagram post when someone taps it.
//
// To add a video:
// 1. Copy the post's code from its link: instagram.com/p/<code>/
// 2. Save a still from the video (portrait, about 720 × 1280) as public/images/videos/<slug>.jpg
// 3. Add an entry below, with one or more `themes`. The list is sorted newest first on the page, so order here doesn't matter.

/** Theme filters on the page, in the order they're shown. A video can have several. */
export const themes = [
  { id: "cards", label: "Christmas cards" },
  { id: "crafts", label: "Easy crafts" },
  { id: "animals", label: "Cute animals" },
  { id: "trees", label: "Christmas trees" },
  { id: "winter-scenes", label: "Winter scenes" },
  { id: "magnets", label: "Painted magnets" },
  { id: "flowers", label: "Flowers" },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export type Video = {
  slug: string;
  /** The code from the Instagram link: instagram.com/p/<code>/ */
  instagram: string;
  title: string;
  description: string;
  /** Which theme filters it shows up under (see `themes` above). */
  themes: ThemeId[];
  /** What it's made with, shown under the title. */
  medium: "Watercolour" | "Oil" | "Craft" | "Coloured pencil";
  /** When it was posted, YYYY-MM-DD. */
  date: string;
  /** Length in seconds. */
  seconds: number;
};

export const videos: Video[] = [
  {
    slug: "winter-landscape-card",
    themes: ["cards", "winter-scenes"],
    instagram: "DfkZcoIxyr1",
    title: "Winter landscape Christmas card",
    description: "A snowy watercolour landscape with a little snowman, painted start to finish on a Christmas card.",
    medium: "Watercolour",
    date: "2026-11-10",
    seconds: 28,
  },
  {
    slug: "watercolour-poppy",
    themes: ["flowers"],
    instagram: "DflZ4G6xvvp",
    title: "Watercolour poppies",
    description: "Lest we forget. Paint a bunch of red watercolour poppies with me for Remembrance Day.",
    medium: "Watercolour",
    date: "2026-11-11",
    seconds: 27,
  },
  {
    slug: "red-bird-card",
    themes: ["cards", "animals"],
    instagram: "DfnINKtBHvR",
    title: "Little red bird card in six steps",
    description: "A cute winter bird on a branch in six easy steps. You don't need any drawing skills. Save it for your holiday cards!",
    medium: "Watercolour",
    date: "2026-11-11",
    seconds: 23,
  },
  {
    slug: "polar-bear-magnet",
    themes: ["magnets", "animals"],
    instagram: "Dfs2I-iRsZt",
    title: "Polar bear magnet in oil",
    description: "A tiny polar bear painted in oil on a fridge magnet. A hand-painted Christmas gift.",
    medium: "Oil",
    date: "2026-11-13",
    seconds: 24,
  },
  {
    slug: "christmas-tree-magnet",
    themes: ["magnets", "trees"],
    instagram: "Dfs_XFeR4wW",
    title: "Christmas tree magnet in oil",
    description: "A little Christmas tree painted in oil on a fridge magnet.",
    medium: "Oil",
    date: "2026-11-14",
    seconds: 24,
  },
  {
    slug: "winter-day-deer-card",
    themes: ["cards", "animals", "winter-scenes"],
    instagram: "DfxpRKJB-hJ",
    title: "Winter day Christmas card with a deer",
    description: "A deer on a quiet winter day, painted in watercolour on a Christmas card.",
    medium: "Watercolour",
    date: "2026-11-15",
    seconds: 35,
  },
  {
    slug: "christmas-stamp",
    themes: ["crafts", "trees"],
    instagram: "Df2tCVlhZ1F",
    title: "Handmade Christmas stamp",
    description: "Make your own Christmas tree stamp. A fun craft to do with kids.",
    medium: "Craft",
    date: "2026-11-17",
    seconds: 27,
  },
  {
    slug: "snowman-card",
    themes: ["cards"],
    instagram: "Df4pNu4xcV7",
    title: "Snowman Christmas card",
    description: "The whole painting process for a simple watercolour snowman card.",
    medium: "Watercolour",
    date: "2026-11-18",
    seconds: 41,
  },
  {
    slug: "santa-reindeer-card",
    themes: ["cards", "animals"],
    instagram: "Df6Cf7iRbYG",
    title: "Santa and reindeer card",
    description: "A super easy, super quick Christmas card with Santa and a reindeer. You don't need any drawing skills.",
    medium: "Watercolour",
    date: "2026-11-19",
    seconds: 24,
  },
  {
    slug: "tape-roll-card",
    themes: ["cards", "crafts"],
    instagram: "Df7p3RfhDuO",
    title: "Christmas card with a roll of tape",
    description: "A super easy Christmas card with a bow, traced around a roll of tape.",
    medium: "Craft",
    date: "2026-11-19",
    seconds: 25,
  },
  {
    slug: "toilet-roll-ornament-card",
    themes: ["cards", "crafts"],
    instagram: "DgAjJxdBbFv",
    title: "Ornament card with a toilet paper roll",
    description: "Use an empty toilet paper roll to print sparkly Christmas ornaments on a card.",
    medium: "Craft",
    date: "2026-11-21",
    seconds: 26,
  },
  {
    slug: "winter-bunny-postcard",
    themes: ["cards", "animals", "winter-scenes"],
    instagram: "DgDFxfMxSA4",
    title: "Winter forest postcard with a bunny",
    description: "Winter forest vibes and a cute little bunny, painted in watercolour on a Christmas postcard.",
    medium: "Watercolour",
    date: "2026-11-22",
    seconds: 39,
  },
  {
    slug: "pop-up-tree-card",
    themes: ["cards", "crafts", "trees"],
    instagram: "DgDx4thh8Hd",
    title: "Pop-up Christmas tree card",
    description: "A Christmas card with a tree that pops up when you open it.",
    medium: "Craft",
    date: "2026-11-22",
    seconds: 36,
  },
  {
    slug: "easy-christmas-tree",
    themes: ["trees"],
    instagram: "DgGYv9ERAZH",
    title: "Easy watercolour Christmas tree",
    description: "An easy Christmas tree painting in watercolour.",
    medium: "Watercolour",
    date: "2026-11-23",
    seconds: 37,
  },
  {
    slug: "ornament-card",
    themes: ["cards"],
    instagram: "DgLKNbARYB-",
    title: "Coloured pencil ornament card",
    description: "Super simple Christmas ornaments in coloured pencil and gold pen.",
    medium: "Coloured pencil",
    date: "2026-11-25",
    seconds: 31,
  },
];

/** Newest first. */
export const sortedVideos = [...videos].sort((a, b) => b.date.localeCompare(a.date));

export const getVideo = (slug: string) => videos.find((v) => v.slug === slug);

/** The video's own page on this site. */
export const videoPath = (v: Video) => `/paint-with-me/${v.slug}`;

/** A theme's id, if `id` is one. Used to read ?theme= from the address bar. */
export const themeId = (id: string | null | undefined): ThemeId | null =>
  themes.find((t) => t.id === id)?.id ?? null;

export const themeLabel = (id: ThemeId) => themes.find((t) => t.id === id)!.label;

/** Other videos to suggest under one: those sharing the most themes first, then the newest. */
export function relatedVideos(video: Video, count = 5) {
  const shared = (v: Video) => v.themes.filter((t) => video.themes.includes(t)).length;
  return sortedVideos
    .filter((v) => v.slug !== video.slug)
    .map((v, i) => ({ v, score: shared(v), i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, count)
    .map(({ v }) => v);
}

export const posterOf = (v: Video) => `/images/videos/${v.slug}.jpg`;
export const instagramUrl = (v: Video) => `https://www.instagram.com/p/${v.instagram}/`;
export const embedUrl = (v: Video) => `https://www.instagram.com/p/${v.instagram}/embed/`;

/** 0:27 */
export const lengthOf = (v: Video) => `${Math.floor(v.seconds / 60)}:${String(v.seconds % 60).padStart(2, "0")}`;
