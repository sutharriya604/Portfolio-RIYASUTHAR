import PageHeader from "../components/PageHeader.jsx";
import SkillCard from "../components/SkillCard.jsx";
import { skillCategories } from "../data/skills.js";
import "../styles/skills.css";

/**
 * /skills — reads entirely from data/skills.js.
 * To add or remove a skill, edit the data file only.
 */
export default function Skills() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="What I work with"
        subtitle="Technologies and tools I use to design, build and ship web applications."
      />

      <div className="skills__groups">
        {skillCategories.map((group) => (
          <div key={group.id}>
            <h2 className="skills__group-title">{group.title}</h2>
            <div className="skills__cards">
              {group.skills.map((skill, i) => (
                <SkillCard key={skill.name} name={skill.name} icon={skill.icon} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
