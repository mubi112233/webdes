import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { HomeBelowFold } from "@/components/HomeBelowFold.hybrid";
import { Blog } from "@/components/Blog";
import { CaseStudies } from "@/components/CaseStudies.server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchApiData, API_ENDPOINTS, normalizeLanguage, fetchFAQ, type HeroData } from "@/lib/api";
import { generateFAQSchema, generateBreadcrumbSchema, generateSocialMediaServiceSchema } from "@/lib/structured-data";
import { SITE_URL, absoluteUrl, hreflangAlternates, publicLocalePathSegment } from "@/lib/site-url";

export const revalidate = 3600;

const SUPPORTED_LANGS = ['en', 'ge', 'de'];

async function getHeroMeta(lang: string) {
  try {
    const data = await fetchApiData<{ hero: any | any[] }>(API_ENDPOINTS.HERO, normalizeLanguage(lang));
    if (!data?.hero) return null;

    // Handle array response (multiple heroes)
    if (Array.isArray(data.hero)) {
      // Prefer hero with metaTitle/metaDescription for SEO, then fall back to newest
      const withMeta = data.hero.find((h: any) => h.metaTitle || h.metaDescription);
      if (withMeta) {
        console.log(`[getHeroMeta] Found hero with SEO meta:`, withMeta._id);
        return withMeta;
      }
      // Sort by _id (newest first - MongoDB ObjectId contains timestamp)
      const sorted = data.hero.sort((a: any, b: any) => {
        const idA = a._id || '';
        const idB = b._id || '';
        return idB.localeCompare(idA);
      });
      console.log(`[getHeroMeta] Found ${sorted.length} heroes, using newest:`, sorted[0]?._id);
      return sorted[0] || null;
    }

    return data.hero;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = rawLang === 'de' || rawLang === 'ge' ? 'ge' : 'en';
  const hero = await getHeroMeta(lang);
  console.log("[generateMetadata] hero data:", JSON.stringify({ metaTitle: hero?.metaTitle, metaDescription: hero?.metaDescription, metaKeywords: hero?.metaKeywords, title: hero?.title, _id: hero?._id }));

  const title =
    hero?.metaTitle ||
    (lang === "ge"
      ? "don-social — Social Media Agentur | Instagram, TikTok & LinkedIn wachsen"
      : "don-social — Social Media Management Agency | Instagram, TikTok & LinkedIn");
  const description =
    hero?.metaDescription ||
    (lang === "ge"
      ? "Full-Service Social Media Management: Inhalte, Community, Analytics – alles für Sie erledigt. Wachsen Sie auf Instagram, TikTok & LinkedIn."
      : "Full-service social media management: content creation, community management, analytics & paid ads — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn.");
  const keywordsFromHero = hero?.metaKeywords
    ? hero.metaKeywords.split(",").map((k: string) => k.trim())
    : null;
  const defaultDeKeywords = [
    "Social Media Agentur",
    "Instagram wachsen",
    "TikTok Management",
    "LinkedIn Marketing",
    "Social Media Management",
    "Content Erstellung",
    "Community Management",
    "Social Media Strategie",
    "Markenaufbau",
    "Follower wachsen",
    "don-social",
  ];
  const defaultEnKeywords = [
    "social media management",
    "social media agency",
    "grow social media accounts",
    "instagram growth",
    "tiktok management",
    "linkedin marketing",
    "content creation",
    "community management",
    "social media strategy",
    "follower growth",
    "don-social",
  ];
  const keywords = keywordsFromHero ?? (lang === "ge" ? defaultDeKeywords : defaultEnKeywords);
  const pathSeg = publicLocalePathSegment(lang);
  const canonical = absoluteUrl(`/${pathSeg}`);
  const { languages } = hreflangAlternates("");

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: "don-social",
      locale: lang === "ge" ? "de_DE" : "en_US",
      alternateLocale: lang === "ge" ? "en_US" : "de_DE",
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: lang === "ge" ? "don-social — Social Media Agentur | Instagram, TikTok & LinkedIn" : "don-social — Social Media Management Agency | Instagram, TikTok & LinkedIn",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

const pageJsonLd = (baseUrl: string) => ({
  en: {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "don-social — Social Media Management Services",
    provider: { "@type": "Organization", name: "don-social", url: baseUrl },
    description:
      "Full-service social media management: content creation, community management, analytics & paid ads — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn.",
    areaServed: { "@type": "Place", name: "Worldwide" },
    availableLanguage: ["English", "German"],
    url: `${baseUrl}/en`,
    inLanguage: "en-US",
  },
  ge: {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "don-social — Social Media Management Services",
    provider: { "@type": "Organization", name: "don-social", url: baseUrl },
    description:
      "Full-Service Social Media Management: Inhalte, Community, Analytics – alles für Sie erledigt. Wachsen Sie auf Instagram, TikTok & LinkedIn.",
    areaServed: { "@type": "Place", name: "Worldwide" },
    availableLanguage: ["Deutsch", "Englisch"],
    url: `${baseUrl}/de`,
    inLanguage: "de-DE",
  },
});

export default async function HomeLangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLangValue } = await params;
  const rawLang = rawLangValue?.toLowerCase();

  if (!SUPPORTED_LANGS.includes(rawLang)) {
    notFound();
  }

  const lang = rawLang === 'de' || rawLang === 'ge' ? 'ge' : 'en';
  const jsonLd = pageJsonLd(SITE_URL)[lang];

  // Fetch hero data server-side so crawlers see real content in HTML
  const heroApiData = await fetchApiData<{ hero: HeroData | HeroData[] }>(API_ENDPOINTS.HERO, normalizeLanguage(lang));
  let initialHero: HeroData | null = null;
  if (heroApiData?.hero) {
    if (Array.isArray(heroApiData.hero)) {
      const sorted = [...heroApiData.hero].sort((a, b) => (b._id || '').localeCompare(a._id || ''));
      initialHero = sorted[0] || null;
    } else {
      initialHero = heroApiData.hero;
    }
  }

  // Fetch FAQ data for structured data
  const faqData = await fetchFAQ(normalizeLanguage(lang));
  const faqs = faqData?.faqs?.slice(0, 10) || [];

  // Generate FAQ schema
  const faqSchema = faqs.length > 0
    ? generateFAQSchema(faqs.map((f: any) => ({ question: f.question, answer: f.answer })))
    : null;

  // Generate breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: lang === 'ge' ? 'Startseite' : 'Home', href: `/${lang}` },
  ]);

  const socialMediaSchema = generateSocialMediaServiceSchema();

  return (
    <div className="min-h-screen bg-background" suppressHydrationWarning>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        suppressHydrationWarning
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          suppressHydrationWarning
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(socialMediaSchema) }}
      />
      <Navbar />
      <main id="main-content" className="overflow-x-hidden">
        <Hero initialData={initialHero} />
        <HomeBelowFold lang={lang} />
        {/* Blog and Case Studies sections */}
        <section className="py-12">
          <Blog />
        </section>
        <section className="py-12">
          <CaseStudies lang={lang} />
        </section>
      </main>
    </div>
  );
}
