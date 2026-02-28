import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Contact.css";

export default function ContactPage() {
  const navigate = useNavigate();
  const [captcha, setCaptcha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captcha !== "12") {
      alert("Captcha incorrect. Please solve 6 + 6 correctly.");
      return;
    }

    alert("Form Submitted Successfully!");
  };

  return (
    <div className="contact-wrapper">

      <section className="contact-main">

        {/* LEFT SIDE */}
        <div className="left-content">
          <h1>
            Let’s Build The <span>Future Together</span>
          </h1>
          <p>
            ShahTech is your trusted digital engineering partner.
            Share your project vision and our experts will connect with you.
          </p>
        
        <div className="process-row">

          <div className="process-card">
            <div className="icon-circle">💡</div>
            <h3>Tell Us Your Vision</h3>
            <p>
              Share your business idea and goals. We listen carefully
              and understand your exact requirements.
            </p>
          </div>

          <div className="process-card">
            <div className="icon-circle">📞</div>
            <h3>Get a Free Consultation</h3>
            <p>
              Our experts analyze your idea and provide strategic
              guidance tailored to your business.
            </p>
          </div>

          <div className="process-card">
            <div className="icon-circle">📄</div>
            <h3>Receive Detailed Proposal</h3>
            <p>
              Get a complete roadmap including cost estimation,
              timeline and execution strategy.
            </p>
          </div>
          
        </div>
          
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Share Your Project Vision</h2>

          <div className="form-row">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Work Email*" required />
          </div>

          <div className="form-row">
            <select required>
              <option value="">Budget Range</option>
              <option>₹50K - ₹2L</option>
              <option>₹2L - ₹10L</option>
              <option>₹10L+</option>
            </select>

            <input type="tel" placeholder="Contact Number*" required />
          </div>

          <textarea
            placeholder="Describe your project idea..."
            required
          ></textarea>

          <input type="file" className="file-input" />

          <div className="trust-lines">
            <p>✔ Guaranteed quick response</p>
            <p>✔ 100% Confidential & NDA Protected</p>
          </div>

          <div className="captcha-box">
            <span>6 + 6 = </span>
            <input
              type="text"
              value={captcha}
              onChange={(e) => setCaptcha(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>

      </section>

      {/* BELOW FORM SECTION */}
      <section className="bottom-info">

        <div className="office-box">
          <h2>Our Office</h2>
          <h3>India</h3>
          <p><strong>ShahTech Headquarters</strong></p>
          <p>Sec 135 Noida, Delhi-NCR, India</p>
          <p>Email: contact@shahtech.com</p>
          <p>Phone: +91 XXXXX 00999</p>
        </div>

        <div className="join-box">
          <h3>Join Our Team</h3>
          <p>We’re hiring passionate developers & innovators.</p>
          <button onClick={() => navigate("/careers")}>
            Explore Careers
          </button>
        </div>

      </section>

    </div>
  );
}