import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* ===== TOP SECTION ===== */}
      <div className="footer-top">

        {/* LEFT SIDE */}
        <div className="footer-brand">
          <h2>ShahTech</h2>
          <p className="brand-desc">
            Enterprise software development and cloud engineering company
            helping businesses accelerate digital transformation.
          </p>
          <p className="brand-sub">
            Headquartered in India. Delivering enterprise-grade digital
            solutions globally through a remote-first delivery model.
          </p>

          <div className="social-links">
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>

        {/* RIGHT SIDE - COMPACT HQ CARD */}
        <div className="footer-office-wrapper">
          <div className="office-card">
            <h4>India (Head Office)</h4>
            <p>Noida, Uttar Pradesh</p>
            <p>Email: info@shahtech.com</p>
            <p>Phone: +91 9520653146</p>
            <p>Mon–Fri | 9:00 AM – 6:00 PM IST</p>
            <button className="delivery-btn">Global Delivery Model</button>
          </div>
        </div>

      </div>

      {/* ===== GRID SECTION ===== */}
      <div className="footer-grid">

        <div>
          <h5>Company</h5>
          <ul>
            <li>About</li>
            <li>Leadership</li>
            <li>Careers</li>
            <li>CSR</li>
            <li>Compliance</li>
          </ul>
        </div>

        <div>
          <h5>Services</h5>
          <ul>
            <li>Digital Transformation</li>
            <li>Cloud Engineering</li>
            <li>AI & Data Analytics</li>
            <li>Enterprise Applications</li>
            <li>IT Consulting</li>
          </ul>
        </div>

        <div>
          <h5>Industries</h5>
          <ul>
            <li>Banking & Finance</li>
            <li>Healthcare</li>
            <li>Retail & E-Commerce</li>
            <li>Telecom</li>
            <li>Manufacturing</li>
          </ul>
        </div>

        <div>
          <h5>Resources</h5>
          <ul>
            <li>Blogs</li>
            <li>Case Studies</li>
            <li>Whitepapers</li>
            <li>Press Releases</li>
          </ul>
        </div>

      </div>

      {/* ===== BOTTOM STRIP ===== */}
      <div className="footer-bottom">
        <div className="legal-links">
          <span>Sitemap</span>
          <span>Privacy Policy</span>
          <span>Terms of Use</span>
          <span>Code of Conduct</span>
        </div>
        <p>© 2026 ShahTech. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;