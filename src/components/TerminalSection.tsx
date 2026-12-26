import { Fragment } from "react";
import { TECH_SKILLS } from "@/content/cv";
import { Terminal } from "./Terminal";
import "./terminal-section.css";

// The skill list is repeated so the scrolling ticker never runs out of text.
const TICKER_REPEATS = 3;

function TickerTrack({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={reverse ? "ticker-track reverse" : "ticker-track"}>
      {Array.from({ length: TICKER_REPEATS }, (_, repeat) =>
        TECH_SKILLS.map((skill) => (
          <Fragment key={`${repeat}-${skill}`}>
            {skill}
            <i />
          </Fragment>
        )),
      )}
    </div>
  );
}

export function TerminalSection() {
  return (
    <section className="shell">
      <div className="ticker" aria-hidden="true">
        <TickerTrack />
        <TickerTrack reverse />
      </div>
      <div className="wrap">
        <div className="shell-grid">
          <div>
            <h2>
              <span className="mask-in">Liever in de terminal?</span>
            </h2>
            <p>Klik in het venster en typ een commando, of kies er een met de knoppen.</p>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  );
}
