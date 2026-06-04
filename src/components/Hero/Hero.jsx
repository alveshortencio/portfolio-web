import { motion } from "framer-motion";
import "./Hero.css";

const roles = ["Desenvolvedor ABAP", "SAP Fiori Developer", "SAP Build Automation", "Web API Developer"];

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow" />
      <div className="container hero-container">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Olá, me chamo
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Gabriel Alves <span className="highlight">Hortêncio</span>
          </motion.h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <TypedText roles={roles} />
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Desenvolvedor SAP com experiência em ABAP, SAP Fiori Elements,
            Web APIs e SAP Build Process Automation — criando soluções modernas
            e escaláveis para ambientes corporativos.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <a href="#projects" className="btn btn-primary">
              Ver Projetos
            </a>
            <a href="#contact" className="btn btn-outline">
              Fale Comigo
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <div className="avatar-ring">
            <div className="avatar-inner">
              <span className="avatar-code">
                <span className="code-purple">SAP</span>
                <br />
                <span className="code-white">{"{"}</span>
                <br />
                <span className="code-indent code-blue">  ABAP</span>
                <br />
                <span className="code-indent code-green">  Fiori</span>
                <br />
                {/* <span className="code-indent code-blue">  </span>
                <br /> */}
                <span className="code-white">{"}"}</span>
              </span>
            </div>
          </div>
          <div className="orbit orbit-1">
            <div className="planet planet-1" title="SAP" />
          </div>
          <div className="orbit orbit-2">
            <div className="planet planet-2" title="ABAP" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}

function TypedText({ roles }) {
  return (
    <div className="typed-wrapper">
      <span className="typed-prefix">Sou </span>
      <motion.span
        className="typed-role"
        key={roles[0]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {roles[0]}
      </motion.span>
    </div>
  );
}
