import {
  AI_COMMITS_WITH_CLAUDE,
  CAREER,
  CONTACT_LINKS,
  EDUCATION,
  formatDutchNumber,
  HYCARE_COMMITS_BY_PART,
  HYCARE_STREAK,
  HYCARE_TOTAL_COMMITS,
  PROTOFORGE_PROJECTS,
  TECH_SKILLS,
} from "./cv";

const FIGURE_COLUMN_WIDTH = 10;
const PROJECT_COLUMN_WIDTH = 23;
const CAREER_PERIOD_COLUMN_WIDTH = 22;
const EDUCATION_PERIOD_COLUMN_WIDTH = 14;

function withoutProtocol(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

const commitsByPart = HYCARE_COMMITS_BY_PART.map(
  (part) => `${part.label.toLowerCase()} ${formatDutchNumber(part.value)}`,
).join(", ");

export const TERMINAL_COMMANDS: Readonly<Record<string, string>> = {
  whoami: "Melle Linschoten, app developer uit Hapert.\nOverdag HyCare, daarnaast ProtoForge.",
  help: "Commando's: whoami, werk, cijfers, projecten, ai, loopbaan, opleiding, skills, contact, clear",
  werk: "App Developer bij MS Schippers (The Schippers Group), sinds februari 2023.\nIk bouw aan de HyCare-app: backend, app en dashboard.",
  cijfers: [
    "HyCare in 2026",
    `${formatDutchNumber(HYCARE_TOTAL_COMMITS).padEnd(FIGURE_COLUMN_WIDTH)}commits (${commitsByPart})`,
    `${"562".padEnd(FIGURE_COLUMN_WIDTH)}pull requests gemerged`,
    `${"412".padEnd(FIGURE_COLUMN_WIDTH)}reviews voor collega's`,
    `${"+167.168".padEnd(FIGURE_COLUMN_WIDTH)}regels code geschreven, 94.690 opgeruimd`,
    `${String(HYCARE_STREAK.workdays).padEnd(FIGURE_COLUMN_WIDTH)}werkdagen op rij gecommit`,
  ].join("\n"),
  projecten: PROTOFORGE_PROJECTS.map(
    (project) => `${project.name.padEnd(PROJECT_COLUMN_WIDTH)}${project.summary}`,
  ).join("\n"),
  ai: [
    `${AI_COMMITS_WITH_CLAUDE} commits samen met Claude.`,
    "Een eigen AI-reviewagent: 76 reviews op GitHub.",
    "Claude Wrapped: mijn eigen tool, gebouwd met Claude.",
  ].join("\n"),
  loopbaan: CAREER.map((job) => `${job.period.padEnd(CAREER_PERIOD_COLUMN_WIDTH)}${job.role}`).join(
    "\n",
  ),
  opleiding: EDUCATION.map(
    (study) =>
      `${study.period.padEnd(EDUCATION_PERIOD_COLUMN_WIDTH)}${study.title}, ${study.school}`,
  ).join("\n"),
  skills: TECH_SKILLS.join(", "),
  contact: [
    CONTACT_LINKS.email,
    withoutProtocol(CONTACT_LINKS.linkedIn),
    withoutProtocol(CONTACT_LINKS.protoForge),
  ].join("\n"),
  sudo: "Leuk geprobeerd.",
};

export const TERMINAL_INTRO_COMMANDS = ["whoami", "help"] as const;

export const TERMINAL_SHORTCUTS = [
  "werk",
  "cijfers",
  "projecten",
  "ai",
  "loopbaan",
  "skills",
  "contact",
  "clear",
] as const;
