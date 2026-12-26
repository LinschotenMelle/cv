import { PERSON } from "@/lib/site";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { Shapes } from "./Shapes";
import "./contact-footer.css";

export function ContactFooter() {
  return (
    <footer className="contact layer" id="contact">
      <Shapes />
      <div className="wrap">
        <h2>
          <span className="mask-in">
            Zin om <span className="accent">kennis te maken?</span>
          </span>
        </h2>
        <p>
          Voor een baan, een website of een idee dat nog gebouwd moet worden. Stuur me een bericht
          en ik reageer zo snel mogelijk.
        </p>
        <div className="actions">
          <a className="btn solid" href={`mailto:${PERSON.email}`}>
            Mail Melle
          </a>
          <a className="btn" href={PERSON.linkedInUrl}>
            Bekijk LinkedIn
          </a>
          <a className="btn" href={PERSON.protoForgeUrl}>
            Bezoek protoforge.nl
          </a>
        </div>
        <p className="address">{PERSON.email}</p>
        <CookieSettingsButton />
      </div>
    </footer>
  );
}
