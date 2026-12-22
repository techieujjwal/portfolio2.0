import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

const siteTitle = `${SITE_CONFIG.name} — Software Engineer & Builder`;
const siteUrl = new URL(SITE_CONFIG.url);
const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
};

export const generateMetadata = (): Metadata => ({
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  keywords: [
    "Ujjwal Shukla",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
    "Gemini API",
    "ServiceNow",
    "Portfolio",
    "AKTU",
  ],
  authors: [
    {
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  ],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: siteTitle,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: SITE_CONFIG.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
});

interface PageMetadataInput {
  title: string;
  description: string;
  path: `/${string}` | "/";
}

/**
 * Build a title / description / canonical / Open Graph bundle for a sub-page so
 * every route declares its own canonical URL and social card instead of
 * inheriting the homepage's.
 */
export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} · ${SITE_CONFIG.name}`;
  const url = path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
