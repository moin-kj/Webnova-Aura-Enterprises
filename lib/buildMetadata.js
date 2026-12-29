import { createClient } from "@supabase/supabase-js";
import { seoPageDefaults } from "./seoDefaults";

export async function buildMetadata(pageKey) {
  const defaults = seoPageDefaults[pageKey];
  let seo = defaults;

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", `seo_${pageKey}`)
      .maybeSingle();

    if (data?.value) seo = { ...defaults, ...data.value };
  } catch {}

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://webnova-aura-enterprises.vercel.app";
  const canonical = `${baseUrl}${seo.canonicalPath || "/"}`;
  const socialImage = seo.socialImage?.startsWith("http")
    ? seo.socialImage
    : `${baseUrl}${seo.socialImage || "/hero-bg.png"}`;

  return {
    title: seo.title,
    description: seo.description,
    applicationName: "Webnova Aura Enterprises",
    authors: [{ name: "Webnova Aura Enterprises" }],
    creator: "Webnova Aura Enterprises",
    publisher: "Webnova Aura Enterprises",
    category: "technology",
    alternates: { canonical },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", type: "image/x-icon" },
      ],
      shortcut: "/favicon.ico",
      apple: "/icon.svg",
    },
    robots: seo.index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      title: seo.socialTitle || seo.title,
      description: seo.socialDescription || seo.description,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: seo.socialTitle || seo.title,
          type: "image/png",
        },
      ],
      siteName: "Webnova Aura Enterprises",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.socialTitle || seo.title,
      description: seo.socialDescription || seo.description,
      images: [socialImage],
    },
  };
}
