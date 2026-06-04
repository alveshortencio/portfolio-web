import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const stats = [
  { value: "1+", label: "Anos de Experiência" },
  { value: "3+", label: "Projetos SAP" },
  { value: "4", label: "Tecnologias SAP" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div
          className="section-title"
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <h2>
            Sobre <span>Mim</span>
          </h2>
          <div className="underline" />
        </motion.div>

        <motion.div
          className="about-grid"
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-avatar-col" variants={fadeUp}>
            <div className="about-avatar-wrap">
              <div className="about-avatar-box">
                <div className="about-initials">GAH</div>
                <div className="about-avatar-border" />
              </div>
            </div>
          </motion.div>

          <motion.div className="about-content" variants={fadeUp}>
            <h3 className="about-subtitle">
              Desenvolvedor <span>SAP</span> com foco em soluções modernas e integradas
            </h3>
            <p className="about-text">
              Sou desenvolvedor SAP com experiência em ABAP/ABAP OO em ambientes
              ECC e S/4HANA, criação de interfaces Fiori com SAP Fiori Elements e
              CDS Views, além do desenvolvimento de Web APIs REST/OData.
            </p>
            <p className="about-text">
              Atuo também com SAP Build Process Automation para automação de
              processos de negócio, RPA e workflows, integrando soluções no
              ecossistema SAP BTP de forma eficiente e escalável.
            </p>

            <motion.div className="about-stats" variants={stagger}>
              {stats.map((s) => (
                <motion.div key={s.label} className="stat-card" variants={fadeUp}>
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#contact"
              className="btn btn-primary"
              variants={fadeUp}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Entre em Contato
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
