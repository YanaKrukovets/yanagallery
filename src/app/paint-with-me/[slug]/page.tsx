import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { FollowInstagram } from "@/components/videos/FollowInstagram";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { postDate } from "@/content/journal";
import { shop } from "@/content/site";
import {
  embedUrl,
  getVideo,
  instagramUrl,
  lengthOf,
  relatedVideos,
  themeLabel,
  videoPath,
  videos,
} from "@/content/videos";
import { breadcrumbJsonLd, pageMetadata, videoJsonLd } from "@/lib/seo";

// One video's own page. The video is the main thing on it, which is what search engines need
// to list it in video results. The grid on /paint-with-me links here.

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/paint-with-me/[slug]">): Promise<Metadata> {
  const video = getVideo((await params).slug);
  if (!video) return {};
  // Search results cut descriptions off at about 160 characters; skip the byline when it won't fit.
  const withByline = `${video.description} A ${video.seconds}-second video by Ottawa artist ${shop.artist}.`;
  return pageMetadata({
    title: video.title,
    description: withByline.length <= 160 ? withByline : video.description,
    path: videoPath(video),
  });
}

export default async function VideoPage({ params }: PageProps<"/paint-with-me/[slug]">) {
  const video = getVideo((await params).slug);
  if (!video) notFound();
  const more = relatedVideos(video);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-20 pt-28 outline-none md:px-8 md:pt-36">
        <JsonLd data={videoJsonLd(video)} />
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Paint with me", path: "/paint-with-me" },
            { name: video.title, path: videoPath(video) },
          ])}
        />

        <Link href="/paint-with-me" className="inline-flex min-h-11 items-center text-xs uppercase tracking-[0.2em] text-ink-soft hover:text-ink">
          ← All videos
        </Link>

        <article className="mt-6 grid items-start gap-10 md:grid-cols-[400px_1fr] md:gap-16">
          <iframe
            src={embedUrl(video)}
            title={`${video.title}, video on Instagram`}
            allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
            allowFullScreen
            className="mx-auto h-[min(830px,calc(100dvh-6rem))] w-full max-w-[400px] rounded-sm border border-ink/10 bg-cream"
          />

          <div className="md:sticky md:top-32">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              <time dateTime={video.date}>{postDate(video.date)}</time> · {video.medium} ·{" "}
              <span aria-hidden>{lengthOf(video)}</span>
              <span className="sr-only">{video.seconds} seconds</span>
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">{video.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">{video.description}</p>

            <ul aria-label="Themes" className="mt-8 flex flex-wrap gap-2">
              {video.themes.map((t) => (
                <li key={t}>
                  <Link
                    href={`/paint-with-me?theme=${t}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-xs uppercase tracking-[0.18em] hover:border-ink"
                  >
                    {themeLabel(t)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <FollowInstagram />
              <a
                href={instagramUrl(video)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-xs uppercase tracking-[0.2em] underline decoration-gold underline-offset-4 hover:text-bronze"
              >
                Watch on Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <p className="mt-10 max-w-xl border-t border-ink/15 pt-6 text-ink-soft">
              Rather not paint? Every card, postcard and magnet in the shop is painted by hand, one at a time.{" "}
              <Link href="/collections/christmas" className="text-ink underline decoration-gold underline-offset-4 hover:text-bronze">
                See the hand-painted Christmas cards
              </Link>
              .
            </p>
          </div>
        </article>

        {more.length > 0 && (
          <section aria-labelledby="more-videos" className="mt-24 border-t border-ink/15 pt-16 md:mt-32 md:pt-20">
            <h2 id="more-videos" className="mb-10 font-serif text-4xl leading-[1.05] tracking-tight md:mb-12 md:text-5xl">
              More <span className="accent">to paint</span>
            </h2>
            <VideoGrid videos={more} controls={false} headingLevel="h3" />
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
