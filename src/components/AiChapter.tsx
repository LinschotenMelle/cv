import { AI_COMMITS_WITH_CLAUDE, AI_HIGHLIGHTS } from "@/content/cv";
import { Shapes } from "./Shapes";
import "./ai-chapter.css";

export function AiChapter() {
  return (
    <section className="chapter layer ai-chapter" id="ai">
      <Shapes flipped />
      <div className="wrap">
        <p className="chapter-label">Hoofdstuk 3</p>
        <h2>
          <span className="mask-in">En overal AI</span>
        </h2>
        <div className="ai-grid">
          <div>
            <p className="big-number">{AI_COMMITS_WITH_CLAUDE}</p>
            <p>commits samen met Claude</p>
          </div>
          <ul className="ai-list">
            {AI_HIGHLIGHTS.map((highlight) => (
              <li key={highlight.title}>
                <strong>{highlight.title}</strong>
                {highlight.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
