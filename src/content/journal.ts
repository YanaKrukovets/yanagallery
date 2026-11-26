// Blog posts, newest first. Each post's text lives in its own file in content/posts/.

import type { ComponentType } from "react";
import ChristmasEventsOttawa2026 from "@/content/posts/christmas-events-ottawa-2026";
import OnlineChristmasMarketOpen from "@/content/posts/online-christmas-market-open";
import HandPaintedChristmasCardsOttawa from "@/content/posts/hand-painted-christmas-cards-ottawa";
import ArtTherapyOttawa2026 from "@/content/posts/art-therapy-ottawa-2026";
import WhatToWriteInAChristmasCard from "@/content/posts/what-to-write-in-a-christmas-card";
import HowToHangSmallArt from "@/content/posts/how-to-hang-small-art";
import HumanMadeArtVsAiArt from "@/content/posts/human-made-art-vs-ai-art";
import HalloweenWeekendOttawa2026 from "@/content/posts/halloween-weekend-ottawa-2026";
import HandmadeChristmasGiftsOttawa2026 from "@/content/posts/handmade-christmas-gifts-ottawa-2026";
import OttawaChristmasMarkets2026 from "@/content/posts/ottawa-christmas-markets-2026";

export type Post = {
  slug: string;
  title: string;
  /** One or two sentences for the blog list, search results and share cards. */
  description: string;
  /** Publish date, as YYYY-MM-DD. */
  date: string;
  minutes: number;
  /**
   * The post's picture (in public/), shown at the top of the post and in the blog list. `share`
   * is a 1200 × 630 crop of it for link previews on social media and in chats.
   */
  image?: { src: string; share: string; alt: string };
  /**
   * Product slugs to show in the "From the studio" section at the end of the post. Sold ones
   * are skipped, and other available pieces fill the rest of the row.
   */
  featured?: string[];
  /**
   * Product slugs the post's text writes about (its links and in-post product rows). Each of
   * those product pages links back to the post.
   */
  mentions?: string[];
  Body: ComponentType;
};

export const posts: Post[] = [
  {
    slug: "christmas-events-ottawa-2026",
    title: "Christmas events in Ottawa 2026: lights, skating, Santa and more",
    description:
      "What else to do in Ottawa this December besides the markets: the lights on Parliament Hill, Magic of Lights, Alight at Night, the Orléans Santa parade, free skating and a few Christmas shows, with dates.",
    date: "2026-11-26",
    minutes: 5,
    image: {
      src: "/images/blog/christmas-events-ottawa-2026.jpg",
      share: "/images/blog/christmas-events-ottawa-2026-share.jpg",
      alt: "A Christmas market at night in light snow: a tall Christmas tree covered in gold lights and red ornaments in a cobblestone square, wooden stalls with glowing garlands, a carousel, and people in winter coats under a starry sky with a crescent moon",
    },
    featured: ["festive-christmas-trees-card", "winter-forest-christmas-card", "blue-winter-dreams-magnet", "twilight-tree"],
    mentions: ["snowy-christmas-night-card", "christmas-cardinal-card", "snowy-winter-cottage-card"],
    Body: ChristmasEventsOttawa2026,
  },
  {
    slug: "online-christmas-market-open",
    title: "My online Christmas market is open",
    description:
      "Hand-painted Christmas cards from $2, new designs this week, and free pickup in Blackburn Hamlet. Shop my little Ottawa Christmas market online, no mittens needed.",
    date: "2026-11-06",
    minutes: 3,
    image: {
      src: "/images/blog/online-christmas-market-open.jpg",
      share: "/images/blog/online-christmas-market-open-share.jpg",
      alt: "Three hand-painted watercolour Christmas cards laid out like prints: a turquoise tree on a pink sky with “Ho-Ho-Ho, Joy, Happy”, a pink ornament with gold ribbons and “Joy” in script, and a gingerbread man in a red scarf",
    },
    featured: ["winter-forest-christmas-card", "penguin-christmas-card", "peaceful-waterfall-magnet", "twilight-tree"],
    mentions: ["pink-christmas-ornament-card", "gingerbread-man-christmas-card", "joyful-christmas-tree-card"],
    Body: OnlineChristmasMarketOpen,
  },
  {
    slug: "hand-painted-christmas-cards-ottawa",
    title: "Hand-painted Christmas cards in Ottawa, from a Blackburn Hamlet studio",
    description:
      "Where to buy local, hand-painted Christmas cards in Ottawa, how to tell a real watercolour card from a print, and free pickup in Blackburn Hamlet. Cards from $2.",
    date: "2026-11-03",
    minutes: 5,
    image: {
      src: "/images/blog/hand-painted-christmas-cards-ottawa.jpg",
      share: "/images/blog/hand-painted-christmas-cards-ottawa-share.jpg",
      alt: "A hand-painted watercolour Christmas card of purple evergreen trees on a snowy hill under a pink and golden sunset sky, with “Happy Holidays” handwritten in the snow, on a wooden table beside a pine cone and red berries",
    },
    featured: ["penguin-christmas-card", "winter-bird-christmas-card", "christmas-cat-card", "happy-snowman-postcard"],
    mentions: ["winter-forest-christmas-card", "ink-christmas-tree-card", "watercolour-christmas-tree-card"],
    Body: HandPaintedChristmasCardsOttawa,
  },
  {
    slug: "what-to-write-in-a-christmas-card",
    title: "What to write in a Christmas card: 80 messages for family, friends and coworkers",
    description:
      "80 short Christmas card messages for parents, grandparents, partners, friends, coworkers, your boss, teachers and neighbours, plus funny, religious and happy holidays wishes and how to sign off.",
    date: "2026-11-02",
    minutes: 7,
    image: {
      src: "/images/blog/christmas-card-messages.jpg",
      share: "/images/blog/christmas-card-messages-share.jpg",
      alt: "A watercolour Christmas card of a snowy cabin at sunset next to a blank open card, a gold pen and an envelope with a gold tree seal, on a wooden table with pine branches, red berries, candy cane string, a mug of hot chocolate and string lights",
    },
    featured: ["christmas-gnome-postcard", "happy-snowman-postcard", "blue-winter-dreams-magnet", "twilight-tree"],
    mentions: ["penguin-christmas-card", "winter-bird-christmas-card", "christmas-cat-card"],
    Body: WhatToWriteInAChristmasCard,
  },
  {
    slug: "how-to-hang-small-art",
    title: "How to hang small art: gallery wall ideas for mini paintings",
    description:
      "How high to hang small paintings, how far apart, and five easy gallery wall layouts for mini art, plus where to put it, what hooks to use and what to avoid.",
    date: "2026-11-02",
    minutes: 6,
    image: {
      src: "/images/blog/how-to-hang-small-art.jpg",
      share: "/images/blog/how-to-hang-small-art-share.jpg",
      alt: "A gallery wall of seven small framed paintings in wood and white frames, including a rooster, a snowy cabin, a full moon over a lake, pink flowers, a chickadee on a berry branch and an autumn sunset, hung close together above a wooden sideboard with a candle, books, red berries and trailing plants",
    },
    featured: ["northern-lights-reflection", "cherry-blossom-serenity", "moonlight-shadows", "wildflower-garden"],
    mentions: [
      "folk-rooster",
      "folk-flowers",
      "midnight-blue-blossom",
      "midnight-companion",
      "quiet-companion",
      "peaceful-waterfall-magnet",
    ],
    Body: HowToHangSmallArt,
  },
  {
    slug: "human-made-art-vs-ai-art",
    title: "Why handmade art feels better than AI art (and what science says)",
    description:
      "What research says about human-made art versus AI images: how handmade art affects your brain, stress and mental health, why it's a better buy, and why it means more.",
    date: "2026-11-02",
    minutes: 5,
    image: {
      src: "/images/blog/handmade-vs-ai-art.jpg",
      share: "/images/blog/handmade-vs-ai-art-share.jpg",
      alt: "A hand painting a watercolour of a snowy cabin with glowing windows under a pink and purple winter sky, on textured paper beside a watercolour palette, a speckled mug of tea, a candle, pine branches with red berries and string lights",
    },
    featured: ["christmas-gnome-postcard", "winter-bird-christmas-card", "christmas-cat-card"],
    mentions: ["folk-rooster", "wildflower-garden", "northern-lights-reflection", "moonlight-shadows"],
    Body: HumanMadeArtVsAiArt,
  },
  {
    slug: "art-therapy-ottawa-2026",
    title: "Art therapy in Ottawa: groups, drop-ins and calm art-making this winter",
    description:
      "Free art groups for mental health, art therapy drop-ins and relaxed art-making sessions in Ottawa and Toronto for winter 2026, with dates, prices and how to find an art therapist.",
    date: "2026-11-01",
    minutes: 5,
    image: {
      src: "/images/blog/art-therapy-ottawa.jpg",
      share: "/images/blog/art-therapy-ottawa-share.jpg",
      alt: "A small painting of snowy pine trees at sunset on a wooden easel, beside a jar of brushes, a watercolour palette, a mug of tea and a glowing candle, in a cozy art studio with a window looking out on Parliament Hill in the snow",
    },
    featured: ["cherry-blossom-serenity", "twilight-tree", "wildflower-garden", "autumn-waterfall-magnet"],
    mentions: ["northern-lights-reflection", "moonlight-shadows", "peaceful-waterfall-magnet"],
    Body: ArtTherapyOttawa2026,
  },
  {
    slug: "ottawa-christmas-markets-2026",
    title: "Ottawa Christmas markets 2026: dates, locations and what to buy",
    description:
      "Every Ottawa Christmas market worth a visit in 2026, from Lansdowne and the Museum of History to Watson's Mill and the Originals sale, with dates, addresses, prices and gift ideas.",
    date: "2026-11-01",
    minutes: 5,
    image: {
      src: "/images/blog/ottawa-christmas-markets.jpg",
      share: "/images/blog/ottawa-christmas-markets-share.jpg",
      alt: "Handmade gifts on a snowy wooden table, including a robin card, a small painting of Parliament Hill on an easel, a maple leaf mug and a knit scarf, in front of lit Christmas market stalls with Parliament Hill behind at sunset",
    },
    featured: ["christmas-gnome-postcard", "happy-snowman-postcard", "autumn-waterfall-magnet", "twilight-tree"],
    mentions: [
      "christmas-gnome-postcard",
      "penguin-christmas-card",
      "christmas-cat-card",
      "peaceful-waterfall-magnet",
      "folk-flowers",
      "midnight-companion",
    ],
    Body: OttawaChristmasMarkets2026,
  },
  {
    slug: "handmade-christmas-gifts-ottawa-2026",
    title: "Handmade Christmas gifts from Ottawa, all under $40",
    description:
      "Hand-painted gift ideas from my Ottawa studio, from $2 postcards to $35 framed originals, plus where to find handmade gifts at Ottawa craft fairs this season.",
    date: "2026-10-30",
    minutes: 4,
    image: {
      src: "/images/blog/handmade-christmas-gifts-ottawa.jpg",
      share: "/images/blog/handmade-christmas-gifts-ottawa-share.jpg",
      alt: "Hand-painted Christmas gifts on a wooden table, including snowman and penguin cards and small painted tiles, beside a gift tag reading \"Handmade Christmas Gifts from Ottawa, all under $40\", with Parliament Hill behind",
    },
    featured: ["folk-flowers", "twilight-tree", "cherry-blossom-serenity", "midnight-blue-blossom"],
    mentions: [
      "christmas-gnome-postcard",
      "happy-snowman-postcard",
      "penguin-christmas-card",
      "winter-bird-christmas-card",
      "together-panda-postcard",
      "peaceful-waterfall-magnet",
      "autumn-waterfall-magnet",
      "northern-lights-reflection",
      "folk-rooster",
      "moonlight-shadows",
    ],
    Body: HandmadeChristmasGiftsOttawa2026,
  },
  {
    slug: "halloween-weekend-ottawa-2026",
    title: "An artsy Halloween weekend in Ottawa",
    description:
      "Day of the Dead altars, Nosferatu with a live choir, a museum night and craft fairs: art and handmade things to see in Ottawa over Halloween weekend 2026.",
    date: "2026-10-28",
    minutes: 4,
    image: {
      src: "/images/blog/halloween-cat-porch.jpg",
      share: "/images/blog/halloween-cat-porch-share.jpg",
      alt: "A black cat in a witch hat sitting on a porch beside glowing jack-o'-lanterns, a lantern and autumn leaves",
    },
    // Midnight Blue Blossom, Moonlight Shadows and Twilight Tree are shown together inside the post.
    featured: ["northern-lights-reflection", "wildflower-garden", "folk-rooster", "cherry-blossom-serenity"],
    mentions: ["midnight-blue-blossom", "moonlight-shadows", "twilight-tree"],
    Body: HalloweenWeekendOttawa2026,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Every product a post writes about or features at the end. */
const productsOf = (post: Post) => new Set([...(post.mentions ?? []), ...(post.featured ?? [])]);

/** Posts that write about or feature a product, newest first. */
export const postsAbout = (productSlug: string) => posts.filter((p) => productsOf(p).has(productSlug));

/**
 * Other posts to read next: the ones sharing the most products with this post first, then the
 * newest. Every post links to its neighbours this way without adding links by hand.
 */
export function relatedPosts(post: Post, count = 3) {
  const own = productsOf(post);
  const shared = (p: Post) => [...productsOf(p)].filter((slug) => own.has(slug)).length;
  return posts
    .filter((p) => p.slug !== post.slug)
    .map((p, i) => ({ p, score: shared(p), i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, count)
    .map(({ p }) => p);
}

/** "2026-10-28" → "October 28, 2026". Read as UTC so the day doesn't shift with the time zone. */
export const postDate = (date: string) =>
  new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
