import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./Skills.css";

const skillGroups = [
  {
    category: "ABAP & Plataforma SAP",
    skills: [
      { name: "ABAP / ABAP OO", level: 90 },
      { name: "SAP S/4HANA", level: 88 },
      { name: "SAP ECC", level: 85 },
      { name: "BAPIs / BADIs / Enhancements", level: 82 },
    ],
  },
  {
    category: "SAP Fiori Elements",
    skills: [
      { name: "CDS Views / Annotations", level: 78 },
      { name: "OData Services (V2/V4)", level: 75 },
      { name: "List Report / Object Page", level: 72 },
      { name: "SAP Fiori Launchpad", level: 70 },
    ],
  },
  {
    category: "Web APIs",
    skills: [
      { name: "REST APIs", level: 75 },
      { name: "JSON / XML", level: 80 },
      { name: "HTTP / HTTPS (ABAP)", level: 72 },
      { name: "Web Services SOAP", level: 40 },
    ],
  },
  {
    category: "SAP Build Process Automation",
    skills: [
      { name: "SAP Build Process Automation", level: 72 },
      { name: "RPA / Automação de Tarefas", level: 65 },
      { name: "Workflows & Aprovações", level: 70 },
      // { name: "SAP BTP Integration", level: 65 },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          ref={ref}
        >
          <h2>
            Minhas <span>Skills</span>
          </h2>
          <div className="underline" />
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skillGroups.map((group) => (
            <motion.div key={group.category} className="skill-group" variants={cardVariants}>
              <h3 className="skill-category">{group.category}</h3>
              <div className="skill-bars">
                {group.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    inView={inView}
                    delay={i * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillBar({ skill, inView, delay }) {
  return (
    <div className="skill-bar-item">
      <div className="skill-bar-header">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-percent">{skill.level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay + 0.3, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
