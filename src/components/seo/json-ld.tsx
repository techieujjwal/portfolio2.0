import { educationData } from "@/data/achievements";
import { skillsData } from "@/data/skills";
import { SITE_CONFIG } from "@/lib/constants";

function serializeJsonLd(data: unknown) {
  // Escaping `<` prevents a value containing `</script>` from breaking out of
  // the inline script block.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ nonce }: { nonce?: string }) {
  const skills = Array.from(
    new Set(skillsData.flatMap((category) => category.skills.map((skill) => skill.name)))
  );

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_CONFIG.url}/#person`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: `mailto:${SITE_CONFIG.links.email}`,
    jobTitle: "Software Engineer",
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    sameAs: [
      SITE_CONFIG.links.github,
      SITE_CONFIG.links.linkedin,
      SITE_CONFIG.links.leetcode,
    ],
    alumniOf: educationData.map((education) => ({
      "@type": "EducationalOrganization",
      name: education.institution,
    })),
    worksFor: {
      "@type": "Organization",
      name: "Consultiquo",
      url: "https://www.consultiquo.com",
    },
    knowsAbout: skills,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    url: SITE_CONFIG.url,
    name: `${SITE_CONFIG.name} — Portfolio`,
    description: SITE_CONFIG.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE_CONFIG.url}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(person) }}
      />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(website) }}
      />
    </>
  );
}
