import React, { useEffect, useState } from "react";
import { Menu, X, Code } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    closeMenu();

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarHeight = 70;
      const offsetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Kunci scroll body saat mobile menu terbuka
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Listener scroll untuk background navbar & penentuan active section
  useEffect(() => {
    const handleScroll = () => {
      // Toggle state navbar background
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Deteksi active section berdasarkan posisi scroll
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          currentSection = section.id;
        }
      });

      const isBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (isBottom && sections.length > 0) {
        currentSection = sections[sections.length - 1].id;
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Portofolio", href: "#portofolio", id: "portofolio" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <a
        href="#home"
        className="logo"
        onClick={(e) => handleScrollTo(e, "home")}
      >
        <Code className="logo-icon" size={28} />
        <span className="logo-text">Sain</span>
      </a>

      {/* Backdrop overlay saat mobile menu terbuka */}
      {menuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}

      <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={activeSection === link.id ? "active" : ""}
            onClick={(e) => handleScrollTo(e, link.id)}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

export default Navbar;
