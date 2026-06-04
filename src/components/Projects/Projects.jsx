import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./Projects.css";

export const projects = [
  {
    id: 1,
    title: "Projeto Fiori Elements",
    description:
      "Desenvolvimento de 6 relatórios financeiros de alta performance utilizando SAP Fiori Elements. O objetivo foi unificar dados complexos de fluxo de caixa e conciliação em uma interface intuitiva (List Report), reduzindo drasticamente o tempo de fechamento e otimizando a tomada de decisão da equipe financeira através de visões customizadas e ágeis.",
    tags: ["Fiori Elements", "CDS View", "List Report"],
    highlight: true,
  },
  {
    id: 2,
    title: "Projeto ABAP",
    description:
      "Desenvolvimento de Web APIs para extração e integração de dados do SAP (módulos SD, MM, FI e CO) com foco no abastecimento de painéis de Business Intelligence (BI). O objetivo foi centralizar e consolidar informações corporativas cruciais, permitindo a criação de dashboards estratégicos para tomada de decisão em tempo real.",
    tags: ["CDS View", "RAP", "Web APIs"],
    highlight: false,
  },
  {
    id: 3,
    title: "Projeto ABAP",
    description:
      "Integração de sistemas entre o SAP e o software Roadnet para otimização de logística e planejamento de frotas. O objetivo foi automatizar o fluxo de dados para que os documentos de transporte dentro do SAP passassem a ser gerados com base nas melhores roteirizações em tempo real, reduzindo custos operacionais e melhorando o tempo de entrega.",
    tags: ["SAP ECC", "ABAP", "RFC"],
    highlight: false,
  },
  {
    id: 4,
    title: "Projeto Process Automation",
    description:
      "Automatização do fluxo de criação de pedidos de vendas no SAP utilizando o SAP Build Process Automation. O projeto transformou um processo manual em um fluxo inteligente de ponta a ponta, integrando formulários interativos para preenchimento de dados do pedido e gatilhos automatizados para fluxos de aprovação de alçadas antes da efetivação no ERP.",
    tags: ["SAP Build Process Automation", "Workflow", "ABAP"],
    highlight: false,
  },
  // {
  //   id: 5,
  //   title: "Projeto SAP Build Automation",
  //   description:
  //     "Descreva aqui o objetivo, as tecnologias utilizadas e o resultado alcançado com SAP Build Process Automation.",
  //   tags: ["SAP Build", "RPA", "Workflow"],
  //   github: "#",
  //   demo: "#",
  //   highlight: false,
  // },
  // {
  //   id: 6,
  //   title: "Projeto Integração SAP BTP",
  //   description:
  //     "Descreva aqui o objetivo, as tecnologias utilizadas e o resultado alcançado nesta integração com SAP BTP.",
  //   tags: ["SAP BTP", "OData", "Integração"],
  //   github: "#",
  //   demo: "#",
  //   highlight: false,
  // },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          className="section-title"
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2>
            Meus <span>Projetos</span>
          </h2>
          <div className="underline" />
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.div
      className={`project-card${project.highlight ? " highlight" : ""}`}
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
    >
      {project.highlight && <div className="project-badge">Em Destaque</div>}

      <div className="project-card-body">
        <div className="project-icon">
          <span>{"</>"}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>

      <div className="project-footer">
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
