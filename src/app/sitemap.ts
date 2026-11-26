import type { MetadataRoute } from "next";
import { collections } from "@/content/collections";
import { posts } from "@/content/journal";
import { allPhotosOf, products } from "@/content/products";
import { embedUrl, posterOf, videoPath, videos } from "@/content/videos";
import { images } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl(images.hero), absoluteUrl(images.heroSecondary)],
    },
    { url: absoluteUrl("/products"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/gifts"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/collections"), changeFrequency: "weekly", priority: 0.85 },
    {
      url: absoluteUrl("/paint-with-me"),
      ...(videos.length > 0 && { lastModified: videos.map((v) => v.date).sort().at(-1) }),
      changeFrequency: "weekly",
      priority: 0.7,
      images: videos.map((v) => absoluteUrl(posterOf(v))),
    },
    ...videos.map((v) => ({
      url: absoluteUrl(videoPath(v)),
      lastModified: v.date,
      changeFrequency: "monthly" as const,
      priority: 0.5,
      videos: [
        {
          title: v.title,
          description: v.description,
          thumbnail_loc: absoluteUrl(posterOf(v)),
          player_loc: embedUrl(v),
          duration: v.seconds,
          publication_date: v.date,
          family_friendly: "yes" as const,
        },
      ],
    })),
    ...collections.map((c) => ({
      url: absoluteUrl(`/collections/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [absoluteUrl(c.image)],
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: allPhotosOf(p).map((src) => absoluteUrl(src)),
    })),
    {
      url: absoluteUrl("/blog"),
      // The blog index changes when a post is added, so it's as fresh as the newest post.
      ...(posts.length > 0 && { lastModified: posts.map((p) => p.date).sort().at(-1) }),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.5,
      ...(p.image && { images: [absoluteUrl(p.image.src)] }),
    })),
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
