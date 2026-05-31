import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { absoluteUrl, hreflangAlternates, publicLocalePathSegment } from "@/lib/site-url";
import { generateBreadcrumbSchema } from "@/lib/structured-data";

const SUPPORTED_LANGS = ["en", "ge", "de"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const seg = publicLocalePathSegment(raw);
  const isDE = seg === "de";
  const title = isDE ? "Kontakt — Social Media Agentur | don-social" : "Contact — Social Media Management Agency | don-social";
  const description = isDE
    ? "Kontaktieren Sie don-social für eine kostenlose Beratung zu Social Media Management, Instagram-Wachstum, TikTok und LinkedIn-Marketing."
    : "Contact don-social for a free consultation about social media management, Instagram growth, TikTok, and LinkedIn marketing.";
  const { languages } = hreflangAlternates("contact");
  const canonical = absoluteUrl(`/${seg}/contact`);

  return {
    title: { absolute: `${title}` },
    description,
    keywords: isDE
      ? ["don-social Kontakt", "Social Media Agentur Kontakt", "Instagram Wachstum", "TikTok Management", "Social Media Beratung"]
      : ["contact don-social", "social media agency contact", "instagram growth inquiry", "tiktok management", "social media consultation"],
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: isDE ? "de_DE" : "en_US",
      alternateLocale: isDE ? "en_US" : "de_DE",
      siteName: "don-social",
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: "don-social — Social Media Management Agency" }],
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

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!SUPPORTED_LANGS.includes(rawLang?.toLowerCase())) notFound();
  const lang = rawLang === "ge" || rawLang === "de" ? "ge" : "en";
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: lang === "ge" ? "Startseite" : "Home", href: `/${lang}` },
    { label: lang === "ge" ? "Kontakt" : "Contact", href: `/${lang}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient lang={lang} />
    </>
  );
}
