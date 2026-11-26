// Search engine and AI search helpers: the site address, absolute URLs, and the
// schema.org structured data (JSON-LD) that describes the shop, the artist, and each piece.

import type { Metadata } from "next";
import { collections } from "@/content/collections";
import type { Post } from "@/content/journal";
import { allPhotosOf, type Product } from "@/content/products";
import { embedUrl, instagramUrl, posterOf, videoPath, type Video } from "@/content/videos";
import { images, lettermail, shippingOptions, shop } from "@/content/site";

/** The live address. `SITE_URL` on the host overrides it (e.g. for a preview deploy). */
export const siteUrl = (process.env.SITE_URL || "https://artistyana.com").replace(/\/$/, "");

/** Turns a path like "/products" into "https://artistyana.com/products". */
export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

/** The default share picture (app/opengraph-image.tsx), for pages that don't make their own. */
const defaultShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `Hand-painted art by Ottawa artist ${shop.artist}`,
};

export const siteDescription = `Original hand-painted art and handmade gifts by Ottawa artist ${shop.artist}: folk art florals, night skies and landscapes in acrylic and resin, plus hand-painted postcards and fridge magnets. Shop online, with free pickup in Blackburn Hamlet and shipping across Canada.`;

/**
 * Title, description, canonical link and share card for one page. Next.js replaces a parent's
 * `openGraph` instead of merging it, so every page passes the whole thing. The share pictures
 * come from the opengraph-image files in app/ (see lib/shareImage.tsx).
 */
export function pageMetadata({
  title,
  description,
  path,
  ownImage = false,
  image,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  /** True when the page has its own opengraph-image file next to it. */
  ownImage?: boolean;
  /** A 1200 × 630 picture in public/ to share instead of the default one. */
  image?: { url: string; alt: string };
  /** For blog posts (YYYY-MM-DD): shares the page as an article with this publish date. */
  publishedTime?: string;
}): Metadata {
  // Leave `images` out entirely when the page has its own file; even `images: undefined` hides it.
  const shareImage = image ? { ...defaultShareImage, type: "image/jpeg", ...image } : defaultShareImage;
  const images = ownImage ? {} : { images: [shareImage] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(publishedTime ? { type: "article" as const, publishedTime } : { type: "website" as const }),
      siteName: shop.name,
      locale: "en_CA",
      url: path,
      title: `${title} | ${shop.name}`,
      description,
      ...images,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${shop.name}`, description, ...images },
  };
}

// Stable ids so the pieces of structured data can point at each other.
const ids = {
  website: `${siteUrl}/#website`,
  store: `${siteUrl}/#store`,
  artist: `${siteUrl}/#artist`,
};

const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "CA",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 14,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
  merchantReturnLink: absoluteUrl("/terms"),
};

/** The website, the shop, and the artist. Rendered once, in the root layout. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: absoluteUrl("/"),
        name: shop.name,
        alternateName: [`${shop.artist} Art`, "Ottawa Artist"],
        description: siteDescription,
        inLanguage: "en-CA",
        publisher: { "@id": ids.store },
      },
      {
        "@type": "OnlineStore",
        "@id": ids.store,
        name: shop.name,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/icon.png"),
        image: absoluteUrl(images.hero),
        description: siteDescription,
        email: shop.email,
        founder: { "@id": ids.artist },
        sameAs: [shop.instagram],
        currenciesAccepted: "CAD",
        areaServed: [
          { "@type": "City", name: "Ottawa" },
          { "@type": "Country", name: "Canada" },
        ],
        hasMerchantReturnPolicy: returnPolicy,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: shop.email,
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "Person",
        "@id": ids.artist,
        name: shop.artist,
        jobTitle: "Artist",
        description: `${shop.artist} is an artist based in Ottawa, Ontario, who paints small original works: traditional folk art florals and roosters on black, night skies, sunsets and landscapes in acrylic sealed with resin, and hand-painted oil and watercolour postcards and fridge magnets.`,
        url: absoluteUrl("/"),
        image: absoluteUrl(images.artist),
        email: shop.email,
        sameAs: [shop.instagram],
        homeLocation: {
          "@type": "Place",
          name: "Ottawa, Ontario, Canada",
          address: { "@type": "PostalAddress", addressLocality: "Ottawa", addressRegion: "ON", addressCountry: "CA" },
        },
        knowsAbout: ["Folk art", "Acrylic painting", "Resin art", "Oil painting", "Watercolour", "Landscape painting"],
        worksFor: { "@id": ids.store },
      },
    ],
  };
}

/** A breadcrumb trail, e.g. Home › Products › Folk Rooster. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}

// 1–7 days in all, as quoted at checkout (content/site.ts): up to a day to pack, then 1–6 on the way.
const deliveryTime = {
  "@type": "ShippingDeliveryTime",
  handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
  transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 6, unitCode: "DAY" },
};

/**
 * What delivery costs for one piece, by area, from the options in content/site.ts: the local
 * areas by postal code, then the rest of Canada. Postcards and magnets go by Lettermail.
 */
function shippingDetailsFor(product: Product) {
  const rate = (price: number) => ({ "@type": "MonetaryAmount", value: price.toFixed(2), currency: "CAD" });
  const local = shippingOptions.flatMap((o) =>
    "postalPrefixes" in o
      ? [
          {
            "@type": "OfferShippingDetails",
            shippingRate: rate(o.price),
            shippingDestination: { "@type": "DefinedRegion", addressCountry: "CA", postalCodePrefix: [...o.postalPrefixes] },
            deliveryTime,
          },
        ]
      : [],
  );
  const grams = product.letterGrams && product.letterGrams + lettermail.envelopeGrams;
  const letterPrice = grams ? lettermail.tiers.find((t) => grams <= t.upToGrams)?.price : undefined;
  const canada = shippingOptions.find((o) => o.id === "canada")!;
  return [
    ...local,
    {
      "@type": "OfferShippingDetails",
      shippingRate: rate(letterPrice ?? canada.price),
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "CA" },
      deliveryTime,
    },
  ];
}

/** One piece for sale, with its price, stock, delivery, and returns. */
export function productJsonLd(product: Product) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const collection = collections.find((c) => c.slug === product.collection);
  const detail = (label: string) => product.details?.find((d) => d.label === label)?.value;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.title,
    url,
    sku: product.slug,
    image: allPhotosOf(product).map((src) => absoluteUrl(src)),
    description: product.description ?? product.medium,
    category: collection?.title,
    material: detail("Medium"),
    size: detail("Size"),
    brand: { "@type": "Brand", name: shop.name },
    creator: { "@id": ids.artist },
    additionalProperty: product.details?.map((d) => ({
      "@type": "PropertyValue",
      name: d.label,
      value: d.value,
    })),
    offers: {
      "@type": "Offer",
      url,
      price: product.price.toFixed(2),
      priceCurrency: "CAD",
      availability: product.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ids.store },
      hasMerchantReturnPolicy: returnPolicy,
      shippingDetails: shippingDetailsFor(product),
    },
  };
}

/** A list of pieces, for the products and collection pages. */
export function itemListJsonLd(name: string, path: string, list: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    isPartOf: { "@id": ids.website },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/products/${p.slug}`),
        name: p.title,
      })),
    },
  };
}

/** One blog post. */
export function blogPostingJsonLd(post: Post) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.description,
    url,
    datePublished: post.date,
    ...(post.image && { image: absoluteUrl(post.image.src) }),
    inLanguage: "en-CA",
    author: { "@id": ids.artist },
    publisher: { "@id": ids.store },
    isPartOf: { "@id": ids.website },
  };
}

/** The FAQ on the home page. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** The "paint with me" page: a list of the videos, each pointing at its own page. */
export function videoListJsonLd(name: string, path: string, list: Video[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    isPartOf: { "@id": ids.website },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.map((v, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(videoPath(v)),
        name: v.title,
      })),
    },
  };
}

/** One video, on its own page, so search engines can show it with its still and length. */
export function videoJsonLd(video: Video) {
  const url = absoluteUrl(videoPath(video));
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: absoluteUrl(posterOf(video)),
    uploadDate: video.date,
    duration: `PT${video.seconds}S`,
    embedUrl: embedUrl(video),
    url,
    sameAs: instagramUrl(video),
    inLanguage: "en-CA",
    isFamilyFriendly: true,
    creator: { "@id": ids.artist },
    publisher: { "@id": ids.store },
    isPartOf: { "@id": ids.website },
  };
}
