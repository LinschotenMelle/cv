import {
  formatDutchNumber,
  HYCARE_COMMITS_BY_PART,
  HYCARE_FIGURES,
  HYCARE_PROUD_OF,
  HYCARE_STREAK,
  HYCARE_TOTAL_COMMITS,
} from "@/content/cv";
import { Shapes } from "./Shapes";
import "./hycare-chapter.css";

const LARGEST_PART = Math.max(...HYCARE_COMMITS_BY_PART.map((part) => part.value));
const STREAK_GRID_DAYS = HYCARE_STREAK.workdays + HYCARE_STREAK.daysAfterStreak;

function barWidth(value: number): string {
  return `${Math.round((value / LARGEST_PART) * 1000) / 10}%`;
}

export function HycareChapter() {
  return (
    <section className="chapter layer hycare-chapter" id="hycare">
      <Shapes flipped />
      <div className="wrap">
        <p className="chapter-label">Hoofdstuk 1</p>
        <h2>
          <span className="mask-in">Bij HyCare</span>
        </h2>
        <p className="sub">
          Sinds februari 2023 werk ik als App Developer bij MS Schippers in Hapert aan HyCare, de
          app van The Schippers Group. Ik begon er als stagiair en bouw nu aan backend, app en
          dashboard. Dit was mijn 2026.
        </p>

        <div className="hycare-highlights">
          <div>
            <p className="big-number">{formatDutchNumber(HYCARE_TOTAL_COMMITS)}</p>
            <p>commits</p>
            <ul className="bars" aria-label="Commits per onderdeel">
              {HYCARE_COMMITS_BY_PART.map((part) => (
                <li key={part.label}>
                  <span>{part.label}</span>
                  <span className="track">
                    <span className="fill" style={{ width: barWidth(part.value) }} />
                  </span>
                  <span className="value">{formatDutchNumber(part.value)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="streak">
              <span className="streak-count">{HYCARE_STREAK.workdays}</span>
              <span className="streak-text">
                werkdagen
                <br />
                op rij gecommit
              </span>
            </p>
            <div className="days" aria-hidden="true">
              {Array.from({ length: STREAK_GRID_DAYS }, (_, index) => (
                <i key={index} className={index >= HYCARE_STREAK.workdays ? "off" : undefined} />
              ))}
            </div>
            <p className="streak-when">{HYCARE_STREAK.period}</p>
          </div>
        </div>

        <dl className="figures">
          {HYCARE_FIGURES.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.value}</dt>
              <dd>{figure.label}</dd>
            </div>
          ))}
        </dl>

        <div className="proud">
          <h3>Waar ik trots op ben</h3>
          <ul>
            {HYCARE_PROUD_OF.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <span className="pill">{item.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
