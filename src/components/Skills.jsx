import { SKILLS } from "../constants";
import Reveal from "./Reveal";

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="wrap split">
        <Reveal>
          <h2 className="h2">Tech stack</h2>
        </Reveal>

        <div className="rows">
          {Object.entries(SKILLS).map(([categoryKey, category], index) => (
            <Reveal key={categoryKey} className="skill-row" delay={index * 70}>
              <div>
                <h3 className="skill-title">{category.title}</h3>
                {category.subtitle && <p className="skill-sub">{category.subtitle}</p>}
              </div>
              <p className="skill-items">
                {category.items.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
