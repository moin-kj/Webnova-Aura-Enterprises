export default function StructuredData() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://webnova-aura-enterprises.vercel.app";

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Webnova Aura Enterprises",
    url: baseUrl,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Webnova Aura Enterprises",
    url: baseUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
