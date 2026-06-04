import { motion } from "framer-motion";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="brand-bracket">&lt;</span>
          GAH
          <span className="brand-bracket">/&gt;</span>
        </div>
        <p className="footer-text">
          Desenvolvido por{" "}
          <span className="footer-name">Gabriel Alves Hortêncio</span>
        </p>
        <p className="footer-copy">© {year} — Todos os direitos reservados</p>
      </div>
    </motion.footer>
  );
}
