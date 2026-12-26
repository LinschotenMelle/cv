import { CAREER, EDUCATION, LANGUAGES, SKILLS } from "@/content/cv";
import "./career-section.css";

export function CareerSection() {
  return (
    <section className="chapter layer career" id="loopbaan">
      <div className="wrap">
        <h2>
          <span className="mask-in">Loopbaan</span>
        </h2>
        <div className="cols">
          <div>
            <h3>Werk</h3>
            <ol className="rows">
              {CAREER.map((job) => (
                <li key={`${job.period}-${job.role}`}>
                  <span className="when">{job.period}</span>
                  <span>
                    <strong>{job.role}</strong>
                    {job.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="side">
            <div>
              <h3>Opleiding</h3>
              <ol className="rows">
                {EDUCATION.map((study) => (
                  <li key={study.title}>
                    <span className="when">{study.period}</span>
                    <span>
                      <strong>{study.title}</strong>
                      {study.school}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3>Vaardigheden</h3>
              <ul className="tags">
                {SKILLS.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Talen</h3>
              <ul className="tags">
                {LANGUAGES.map((language) => (
                  <li key={language.code}>{language.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
