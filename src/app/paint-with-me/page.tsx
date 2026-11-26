import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHead } from "@/components/ui/SectionHead";
import { FollowInstagram } from "@/components/videos/FollowInstagram";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { shop } from "@/content/site";
import { sortedVideos } from "@/content/videos";
import { breadcrumbJsonLd, pageMetadata, videoListJsonLd } from "@/lib/seo";

// Short video tutorials from Instagram. Add new ones in content/videos.ts.

export const metadata: Metadata = pageMetadata({
  title: "Paint with Me: Easy Video Tutorials",
  description: `Short paint-along videos by Ottawa artist ${shop.artist}: easy watercolour Christmas cards, painted magnets and holiday crafts. No drawing skills needed.`,
  path: "/paint-with-me",
});

export default function PaintWithMePage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-20 pt-28 outline-none md:px-8 md:pt-36">
        <JsonLd data={videoListJsonLd("Paint with me: easy video tutorials", "/paint-with-me", sortedVideos)} />
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Paint with me", path: "/paint-with-me" },
          ])}
        />

        <SectionHead
          as="h1"
          wide
          title={["Paint", { accent: "with me" }]}
          aside={<FollowInstagram />}
          intro="Short videos from my studio table. Most are easy watercolour Christmas cards and little crafts you can make at home, and you don't need any drawing skills. Grab a brush and follow along."
        />

        <VideoGrid videos={sortedVideos} />

        <section className="mt-24 grid gap-10 border-t border-ink/15 pt-16 md:mt-32 md:grid-cols-2 md:pt-20">
          <div>
            <h2 className="font-serif text-3xl leading-snug md:text-4xl">
              New videos <span className="accent">every week</span>
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">
              Follow along on Instagram for new paint-alongs, and tag me if you make one. I&apos;d love to see it.
            </p>
            <a
              href={shop.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-xs uppercase tracking-[0.2em] underline decoration-gold underline-offset-4 hover:text-bronze"
            >
              Follow @{shop.instagramHandle} <span aria-hidden>→</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div>
            <h2 className="font-serif text-3xl leading-snug md:text-4xl">
              Rather <span className="accent">not paint?</span>
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">
              Every card, postcard and magnet in the shop is painted by hand, one at a time, just like in the videos.
            </p>
            <Link
              href="/collections/christmas"
              className="mt-6 inline-block text-xs uppercase tracking-[0.2em] underline decoration-gold underline-offset-4 hover:text-bronze"
            >
              Hand-painted Christmas cards <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
