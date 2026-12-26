import { PERSON } from "@/lib/site";
import { Shapes } from "./Shapes";
import "./intro.css";

const SECTION_LINKS = [
  { href: "#hycare", label: "HyCare" },
  { href: "#protoforge", label: "ProtoForge" },
  { href: "#ai", label: "AI" },
  { href: "#loopbaan", label: "Loopbaan" },
  { href: "#contact", label: "Contact" },
] as const;

export function Intro() {
  return (
    <div className="intro">
      <Shapes />
      <div className="wrap">
        <header className="top">
          <strong>{PERSON.name}</strong>
          <nav aria-label="Onderdelen">
            {SECTION_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </header>
        <h1>
          <span className="first-name">{PERSON.givenName}</span>
          <br />
          <span className="last-name">{PERSON.familyName}</span>
        </h1>
        <div className="intro-grid">
          <div>
            <p className="lede">
              App developer uit Hapert. Overdag bouw ik bij The Schippers Group aan de HyCare-app.
              Daarnaast run ik mijn eigen softwarestudio, ProtoForge.
            </p>
            <div className="actions">
              <a className="btn solid" href={`mailto:${PERSON.email}`}>
                Mail Melle
              </a>
              <a className="btn" href={PERSON.linkedInUrl}>
                Bekijk LinkedIn
              </a>
            </div>
            <p className="mail-text">{PERSON.email}</p>
          </div>
          <div className="worlds">
            <h2>Twee werelden</h2>
            <p>Overdag aan de HyCare-app, daarnaast mijn eigen studio</p>
            <div className="world-cards">
              <a className="world hycare" href="#hycare">
                <span className="name">HyCare</span>
                <span>
                  <span className="role">Developer</span>
                  <span className="of">van de HyCare-app</span>
                </span>
              </a>
              <a className="world protoforge" href="#protoforge">
                <span className="name">ProtoForge</span>
                <span>
                  <span className="role">Oprichter</span>
                  <span className="of">van softwarestudio ProtoForge</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
