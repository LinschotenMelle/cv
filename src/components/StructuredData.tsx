import type { Graph } from "schema-dts";
import { EDUCATION, LANGUAGES, SKILLS } from "@/content/cv";
import {
  PERSON,
  SITE_DESCRIPTION,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const HOME_URL = `${SITE_URL}/`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`;
const PERSON_ID = `${SITE_URL}/#melle`;

// WebSite gives Google the site name, ProfilePage marks this as Melle's profile, Person is who it is about.
const STRUCTURED_DATA: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: HOME_URL,
      name: SITE_NAME,
      inLanguage: "nl",
      author: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": PROFILE_PAGE_ID,
      url: HOME_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "nl",
      dateModified: SITE_LAST_MODIFIED,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON.name,
      givenName: PERSON.givenName,
      familyName: PERSON.familyName,
      url: HOME_URL,
      email: `mailto:${PERSON.email}`,
      jobTitle: PERSON.jobTitle,
      address: {
        "@type": "PostalAddress",
        addressLocality: PERSON.locality,
        addressCountry: "NL",
      },
      worksFor: [
        { "@type": "Organization", name: "MS Schippers (The Schippers Group)" },
        { "@type": "Organization", name: "ProtoForge", url: PERSON.protoForgeUrl },
      ],
      alumniOf: EDUCATION.map((study) => ({
        "@type": study.schoolType,
        name: study.schoolFullName,
      })),
      knowsAbout: ["App development", ...SKILLS],
      knowsLanguage: LANGUAGES.map((language) => language.code),
      sameAs: [PERSON.gitHubUrl, PERSON.linkedInUrl, PERSON.protoForgeUrl],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the JSON can never close the script tag early.
        __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
      }}
    />
  );
}
