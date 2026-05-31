import type { Metadata } from "next";
import { BlogListingClient } from "./BlogListingClient";
import { absoluteUrl, hreflangAlternates, publicLocalePathSegment } from "@/lib/site-url";
import { generateBreadcrumbSchema } from "@/lib/structured-data";
import { fetchApiData, API_ENDPOINTS, normalizeLanguage } from "@/lib/api";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const seg = publicLocalePathSegment(raw);
  const { languages } = hreflangAlternates("blog");
  const canonical = absoluteUrl(`/${seg}/blog`);

  const isDe = seg === "de";
  const title = isDe
    ? "Social Media Blog — Tipps & Strategien | don-social"
    : "Social Media Blog — Tips & Growth Strategies | don-social";
  const description = isDe
    ? "Einblicke, Tipps und Strategien zu Social Media Management, Instagram-Wachstum, TikTok und LinkedIn-Marketing — auf Deutsch."
    : "Insights, tips, and growth strategies for social media management, Instagram, TikTok, and LinkedIn marketing.";

  return {
    title,
    description,
    keywords: isDe
      ? ["Social Media Blog", "Instagram Tipps", "TikTok Strategie", "LinkedIn Marketing", "Social Media Agentur Blog", "don-social"]
      : ["social media blog", "instagram growth tips", "tiktok strategy", "linkedin marketing", "social media agency blog", "don-social"],
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: isDe ? "de_DE" : "en_US",
      alternateLocale: isDe ? "en_US" : "de_DE",
      siteName: "don-social",
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: "don-social — Social Media Blog" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = raw === 'de' || raw === 'ge' ? 'ge' : 'en';

  const blogData = await fetchApiData<{ blogs: any[] }>(API_ENDPOINTS.BLOGS, normalizeLanguage(lang));
  const initialPosts = Array.isArray((blogData as any)?.blogs)
    ? (blogData as any).blogs.sort((a: any, b: any) => (a.order || 0) - (b.order || 0) || (a.blogId || 0) - (b.blogId || 0))
    : [];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: lang === 'ge' ? 'Startseite' : 'Home', href: `/${lang}` },
    { label: "Blog", href: `/${lang}/blog` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogListingClient initialPosts={initialPosts} />
    </>
  );
}
