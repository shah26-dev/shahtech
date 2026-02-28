import { useEffect } from "react";
import "./Services.css";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();
  useEffect(() => {
    const cards = document.querySelectorAll(".lux-card");

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
      });
    });
  }, []);

  return (
    <section className="lux-services">

      {/* Parallax Background Layers */}
      <div className="bg-layer bg1"></div>
      <div className="bg-layer bg2"></div>

      <div className="lux-container">

        {/* LEFT SIDE */}
        <div className="lux-left">
          <h2>
            Engineering Digital <br />
            Excellence For <br />
            Visionary Brands
          </h2>

          <p>
            We craft powerful digital ecosystems combining design,
            scalability and performance to help enterprises dominate markets.
          </p>

          <div className="left-highlight-box">
            <h4>Why Businesses Choose ShahTech</h4>
            <p>
              Strategy-first approach, enterprise architecture,
              performance optimization and long-term innovation focus.
            </p>
          </div>

          <button className="lux-btn" onClick={() => navigate("/contact")}>
            Get Free Consultation
            <span className="arrow">→</span>
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="lux-right">

          <div className="lux-card">
            <h3>AI-Powered Platforms</h3>
            <p>Intelligent automation & data-driven systems</p>
            <span className="card-arrow">→</span>
          </div>

          <div className="lux-card">
            <h3>Enterprise Web Systems</h3>
            <p>High-performance scalable web architecture</p>
            <span className="card-arrow">→</span>
          </div>

          <div className="lux-card">
            <h3>Cloud & DevOps</h3>
            <p>Secure cloud infrastructure & CI/CD pipelines</p>
            <span className="card-arrow">→</span>
          </div>
          
          <div className="lux-card">
            <h3>Cyber Security</h3>
            <p>Enterprise-grade protection & monitoring</p>
            <span className="card-arrow">→</span>
          </div>

          <div className="lux-card">
            <h3>Next-Gen Mobile Apps</h3>
            <p>iOS & Android premium experiences</p>
            <span className="card-arrow">→</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;