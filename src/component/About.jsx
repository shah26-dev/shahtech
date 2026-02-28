import React, { useEffect, useState } from "react";
import "./About.css";

// IMPORT IMAGES
import heroBg from "../assets/hero-bg.jpg";
import leader1 from "../assets/leader1.jpg";
import leader2 from "../assets/leader2.jpg";
import leader3 from "../assets/leader3.jpg";
import leader4 from "../assets/leader4.jpg";
import leader5 from "../assets/leader5.jpg";

import ikea from "../assets/clients/citi1.png";
import google from "../assets/clients/citi1.png";
import citi from "../assets/clients/citi1.png";
import american_express from "../assets/clients/citi1.png";
import citi1 from "../assets/clients/citi1.png";

function About() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Mete Corbaci",
      text: "ShahTech built a scalable digital ecosystem that elevated our customer experience."
    },
    {
      name: "Enterprise CEO",
      text: "Their engineering excellence helped us expand globally."
    },
    {
      name: "Product Head",
      text: "Professional, innovative and results-driven team."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const leaders = [
    { name: "Shah Zuvair", role: "CEO & Director", img: leader1 },
    { name: "Matloov Hasan", role: "Director & Co-Founder", img: leader2 },
    { name: "Mrs Arshi", role: "Director & Co-Founder", img: leader3 },
    { name: "Mohd. Uvesh", role: "CTO & Tech Director", img: leader4 },
    { name: "Mohd. Aman", role: "COO & Operations Head", img: leader5 }
  ];

  return (
    <div className="about-page">

      {/* HERO */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="hero-overlay">
          <h2>Engineering Digital Excellence</h2>
          <p>
            ShahTech transforms enterprises into market leaders through deep
            engineering expertise and modern frameworks.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <h2>5+</h2>
              <p>Industries Mastered</p>
            </div>
            <div className="stat">
              <h2>10+</h2>
              <p>Projects Delivered</p>
            </div>
            <div className="stat">
              <h2>5+</h2>
              <p>Global Recognitions</p>
            </div>
            <div className="stat">
              <h2>7+</h2>
              <p>Years Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients-section">
        <h2>Trusted by Global Brands</h2>

        <div className="clients-grid">
          {[ikea, google, citi, american_express, citi1].map((logo, index) => (
            <div className="client-logo" key={index}>
              <img src={logo} alt="client logo" />
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-card">
          <p>“{testimonials[activeTestimonial].text}”</p>
          <h4>— {testimonials[activeTestimonial].name}</h4>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="leadership-section">
        <h2>Our Core Leadership</h2>
        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <div className="leader-card" key={index}>
              <img src={leader.img} alt={leader.name} />
              <h4>{leader.name}</h4>
              <p>{leader.role}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default About;