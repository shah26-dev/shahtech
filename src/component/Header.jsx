import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id, isPage = false) => {
    if (isPage) {
      navigate(`/${id}`);
      window.scrollTo(0, 0);
      setMenuOpen(false);
      return;
    }

    if (location.pathname === "/") {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }

    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">

        <div className="logo" onClick={() => handleNavClick("home")}>
          <span>Shah</span>Tech
        </div>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>

          <button
            className={isActive("/") ? "active" : ""}
            onClick={() => handleNavClick("home")}
          >
            Home
          </button>

          <button
            className={isActive("/services") ? "active" : ""}
            onClick={() => handleNavClick("services", true)}
          >
            Services
          </button>

          <button
            className={isActive("/careers") ? "active" : ""}
            onClick={() => handleNavClick("careers", true)}
          >
            Careers
          </button>

          <button
            className={isActive("/about") ? "active" : ""}
            onClick={() => handleNavClick("about", true)}
          >
            About
          </button>

          <button
            className="cta-btn"
            onClick={() => handleNavClick("contact", true)}
          >
            Get in Touch
          </button>

        </nav>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

      </div>
    </header>
  );
}

export default Header;