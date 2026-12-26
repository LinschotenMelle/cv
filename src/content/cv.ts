import { PERSON } from "@/lib/site";

export const HYCARE_COMMITS_BY_PART = [
  { label: "Backend", value: 1012 },
  { label: "App", value: 482 },
  { label: "Dashboard", value: 311 },
] as const;

export const HYCARE_TOTAL_COMMITS = 1809;

export const HYCARE_STREAK = {
  workdays: 33,
  // Days shown after the streak in the grid, to round it off to full weeks.
  daysAfterStreak: 2,
  period: "21 juli tot 3 september",
} as const;

export const HYCARE_FIGURES = [
  { value: "562", label: "pull requests gemerged" },
  { value: "412", label: "reviews voor collega's" },
  { value: "16 min", label: "mediaan tot de eerste review" },
  { value: "+167.168", label: "regels code geschreven, en 94.690 opgeruimd" },
] as const;

export const HYCARE_PROUD_OF = [
  {
    title: "Het nieuwe HyCare-dashboard",
    text: "Van eerste opzet tot live.",
    tag: "315 commits",
  },
  {
    title: "Vertaaltool",
    text: "Vertalingen beheren via POEditor, met een automatische check op ontbrekende teksten.",
    tag: "139 commits",
  },
  {
    title: "ROI-calculator voor MS AutoHoofClean",
    text: "Veehouders zien in vier vragen wat het hen oplevert.",
    tag: "Met Claude in Google Apps Script",
  },
] as const;

export const PROTOFORGE_PROJECTS = [
  {
    kind: "Eigen SaaS",
    name: "BoosterRadar",
    text: "Vergelijkt Pokémon TCG-prijzen bij 67 winkels.",
    summary: "eigen SaaS, Pokémon TCG-prijzen bij 67 winkels",
  },
  {
    kind: "Klantwebsite",
    name: "Camping De Bongerd",
    text: "Website voor een familiecamping in Tsjechië.",
    summary: "website voor een familiecamping in Tsjechië",
  },
  {
    kind: "Klantwebsite",
    name: "IgorFotografie",
    text: "Website voor een fotograaf, bijna live.",
    summary: "website voor een fotograaf, bijna live",
  },
  {
    kind: "Community",
    name: "Pokémon GO Eindhoven",
    text: "Community-hub voor meer dan 1.300 trainers.",
    summary: "community-hub voor 1.300+ trainers",
  },
] as const;

export const AI_COMMITS_WITH_CLAUDE = 82;

export const AI_HIGHLIGHTS = [
  { title: "Mijn eigen AI-reviewagent", text: "76 reviews op GitHub" },
  { title: "Claude Wrapped", text: "Mijn eigen tool, gebouwd met Claude" },
] as const;

export const CAREER = [
  {
    period: "feb 2023 – nu",
    role: "App Developer, MS Schippers",
    detail: "The Schippers Group, Hapert. Flutter en Java.",
  },
  {
    period: "lopend",
    role: "Oprichter, ProtoForge",
    detail: "Softwarestudio voor maatwerk apps en websites.",
  },
  {
    period: "sep 2022 – jan 2023",
    role: "Stagiair, MS Schippers",
    detail: "Appontwikkeling met Flutter.",
  },
  {
    period: "jan 2021 – dec 2022",
    role: "Eigenaar, InspireWeb",
    detail: "Zelfstandig, Hapert.",
  },
  {
    period: "feb 2021 – sep 2022",
    role: "Websiteontwikkelaar, TwoBrands B.V.",
    detail: "Parttime, Hooge Mierde.",
  },
  {
    period: "sep 2020 – feb 2021",
    role: "Stagiair webdevelopment, TwoBrands B.V.",
    detail: "Hooge Mierde.",
  },
] as const;

export const EDUCATION = [
  {
    period: "2023 – 2024",
    title: "Associate degree Informatica",
    school: "Avans Hogeschool",
    schoolFullName: "Avans Hogeschool",
    schoolType: "CollegeOrUniversity",
  },
  {
    period: "2019 – 2023",
    title: "Applicatie- en Mediaontwikkeling",
    school: "Summa",
    schoolFullName: "Summa College",
    schoolType: "EducationalOrganization",
  },
] as const;

export const TECH_SKILLS = [
  "Flutter",
  "Java",
  "PHP",
  "SQL",
  "Webflow",
  "Google Apps Script",
  "Google Analytics",
] as const;

export const SKILLS = [...TECH_SKILLS, "Webontwikkeling"] as const;

export const LANGUAGES = [
  { label: "Nederlands, moedertaal", code: "nl" },
  { label: "Engels, professioneel", code: "en" },
  { label: "Duits", code: "de" },
] as const;

export const CONTACT_LINKS = {
  email: PERSON.email,
  linkedIn: PERSON.linkedInUrl,
  protoForge: PERSON.protoForgeUrl,
} as const;

const DUTCH_NUMBER_FORMAT = new Intl.NumberFormat("nl-NL");

export function formatDutchNumber(value: number): string {
  return DUTCH_NUMBER_FORMAT.format(value);
}
