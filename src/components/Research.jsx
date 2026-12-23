import { RESEARCH } from "../constants";
import { RiArrowRightUpLine } from "@remixicon/react";
import Reveal from "./Reveal";

/**
 * Campos de cada entrada de RESEARCH:
 *  - title (obligatorio), summary, date (p. ej. "Oct 2026"), kind (p. ej. "Paper" | "Experiment"), link
 */
const Research = () => {
  if (!RESEARCH?.length) return null;

  return (
    <section className="section" id="research" style={{ paddingBottom: 0 }}>
      <div className="wrap split">
        <Reveal>
          <h2 className="h2">Research</h2>
        </Reveal>

        <div className="papers">
          {RESEARCH.map((item, i) => (
            <Reveal as="article" key={item.title} className="paper" delay={i * 50}>
              <h3 className="paper-title">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.title}
                    <RiArrowRightUpLine className="h-4 w-4" />
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <span className="paper-meta">
                {[item.kind, item.date].filter(Boolean).join(" · ")}
              </span>
              {item.summary && <p className="paper-summary">{item.summary}</p>}
              {item.link && (
  <div style={{ gridColumn: "1 / -1", marginTop: 14 }}>
    <a href={item.link} target="_blank" rel="noopener noreferrer" className="link-arrow">
      {item.linkLabel ?? "Read paper"}
      <RiArrowRightUpLine className="h-4 w-4" />
    </a>
  </div>
)}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
