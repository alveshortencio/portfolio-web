import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiMapPin, FiLinkedin, FiGithub } from "react-icons/fi";
import "./Contact.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  }),
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          className="section-title"
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <h2>
            Entre em <span>Contato</span>
          </h2>
          <div className="underline" />
        </motion.div>

        <motion.div
          className="contact-info contact-info--centered"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0.2}
        >
          <h3 className="contact-info-title">Vamos conversar?</h3>
          <p className="contact-info-text">
            Estou aberto a novas oportunidades e colaborações em projetos SAP.
            Sinta-se à vontade para entrar em contato!
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <FiMail className="detail-icon" />
              <span>galveshortencio@gmail.com</span>
            </div>
            <div className="contact-detail-item">
              <FiMapPin className="detail-icon" />
              <span>Fortaleza - CE, Brasil</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/alveshortencio"
              className="social-btn"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/gabriel-alves-hort%C3%AAncio-864713352/"
              className="social-btn"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiLinkedin size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
