import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projetos", href: "#projects" },
  { label: "Contato", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <motion.nav
      className={`navbar${scrolled ? " scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="nav-container">
        <a href="#home" className="nav-brand">
          <span className="brand-bracket">&lt;</span>
          GAH
          <span className="brand-bracket">/&gt;</span>
        </a>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <a href={link.href} onClick={handleNavClick}>
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <button
          className={`hamburger${menuOpen ? " active" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.nav>
  );
}
