import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";
import { DesignSystemProvider } from "@/components/DesignSystemProvider";
import { SITE_URL, absoluteUrl } from "@/lib/site-url";
   
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
}); 

const poppins = Poppins({
  subsets:    ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f1a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "don-social — Social Media Management Agency | Instagram, TikTok & LinkedIn",
    template: "%s | don-social",
  },
  description:
    "Full-service social media management: content creation, community management, analytics & paid ads — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn. Book a free strategy call today.",
  keywords: [
    "social media management",
    "social media agency",
    "grow social media accounts",
    "instagram growth",
    "tiktok management",
    "linkedin marketing",
    "content creation agency",
    "community management",
    "social media strategy",
    "brand growth",
    "social media marketing",
    "influencer partnerships",
    "paid social advertising",
    "engagement rate",
    "follower growth",
    "don-social",
  ],
  authors: [{ name: "don-social", url: SITE_URL }],
  creator: "don-social",
  publisher: "don-social",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "owA83i5dtMBx2-hhn9CBrI0wGgffRYCV2ux3FXUGG04",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "don-social",
    title: "don-social — Social Media Management Agency | Instagram, TikTok & LinkedIn",
    description:
      "Full-service social media management: content creation, community management, analytics & paid ads — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn.",
    url: absoluteUrl("/en"),
    locale: "en_US",
    alternateLocale: ["de_DE"],
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "don-social — Social Media Management Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "don-social — Social Media Management Agency | Instagram, TikTok & LinkedIn",
    description:
      "Full-service social media management: content creation, community management, analytics & paid ads — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn.",
    images: [absoluteUrl("/opengraph-image")],
  },
  // Per-page alternates are set in each route's generateMetadata.
  // Root layout does NOT set alternates to avoid overriding page-level hreflang.
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "don-social",
  url: SITE_URL,
  logo: absoluteUrl("/opengraph-image"),
  description:
    "Full-service social media management agency helping brands grow on Instagram, TikTok & LinkedIn through content creation, community management, analytics and paid advertising.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "German"],
  },
  areaServed: { "@type": "Place", name: "Worldwide" },
  sameAs: [
    "https://linkedin.com/company/don-social",
    "https://twitter.com/don_social",
    "https://instagram.com/don.social",
    "https://tiktok.com/@don.social",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "don-social",
  url: SITE_URL,
  inLanguage: ["en-US", "de-DE"],
  publisher: { "@type": "Organization", name: "don-social" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Social Media Management",
  provider: {
    "@type": "Organization",
    name: "don-social",
    url: SITE_URL,
  },
  areaServed: { "@type": "Place", name: "Worldwide" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Social Media Management Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Instagram Growth", description: "Content creation, community management and analytics for Instagram" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "TikTok Management", description: "Reels, short-form video content and TikTok growth strategy" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "LinkedIn Marketing", description: "B2B content strategy and LinkedIn audience growth" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Paid Social Advertising", description: "Campaign setup and budget optimization across Meta, TikTok and LinkedIn Ads" },
      },
    ],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "don-social",
  url: SITE_URL,
  logo: absoluteUrl("/opengraph-image"),
  image: absoluteUrl("/opengraph-image"),
  description: "Full-service social media management agency helping brands grow on Instagram, TikTok & LinkedIn",
  priceRange: "€€",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const headersList = await headers();
  const htmlLang = headersList.get("x-html-lang") || "en";

  return (
    <html lang={htmlLang} suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Performance: Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Security */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Y41TLVJ50H" />
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-Y41TLVJ50H');
            `,
          }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <DesignSystemProvider defaultTheme="purple">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            storageKey="don-social-theme"
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </DesignSystemProvider>
      </body>
    </html>
  );
}


