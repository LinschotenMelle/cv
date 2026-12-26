import { PROTOFORGE_PROJECTS } from "@/content/cv";
import { Shapes } from "./Shapes";
import "./protoforge-chapter.css";

export function ProtoforgeChapter() {
  return (
    <section className="chapter layer protoforge-chapter" id="protoforge">
      <Shapes />
      <div className="wrap">
        <p className="chapter-label">Hoofdstuk 2 · Mijn eigen studio</p>
        <h2>
          <span className="mask-in">ProtoForge</span>
        </h2>
        <p className="sub">Maatwerk apps en websites, van idee tot live product.</p>
        <div className="built">
          <h3>Gebouwd met ProtoForge</h3>
          <ul>
            {PROTOFORGE_PROJECTS.map((project) => (
              <li key={project.name}>
                <span className="kind">{project.kind}</span>
                <h4>{project.name}</h4>
                <p>{project.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
