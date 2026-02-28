import { useEffect, useState } from "react";
import "./Careers.css";
import heroBg from "../assets/hero-bg4.jpg";

function Careers() {

  const [activeTab, setActiveTab] = useState("All");
  const [selectedRole, setSelectedRole] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [counts, setCounts] = useState({ projects: 0, team: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  

  const jobsPerPage = 6;

  // Counter Animation
  useEffect(() => {
    let p = 0, t = 0;
    const interval = setInterval(() => {
      if (p < 10) p++;
      if (t < 20) t++;
      setCounts({ projects: p, team: t });
      if (p === 50 && t === 20) clearInterval(interval);
    }, 40);
  }, []);

  const jobs = [
    { role: "Frontend Developer", category: "Development" },
    { role: "Backend Developer", category: "Development" },
    { role: "AI / ML Engineer", category: "AI" },
    { role: "Cloud Engineer", category: "Cloud" },
    { role: "UI / UX Designer", category: "Design" },
    { role: "DevOps Specialist", category: "Cloud" },
    { role: "React Native Developer", category: "Development" },
    { role: "QA Engineer", category: "Development" },
    { role: "Product Manager", category: "Design" },
  ];

  const filteredJobs =
    activeTab === "All"
      ? jobs
      : jobs.filter((job) => job.category === activeTab);

  // Reset page when tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirst, indexOfLast);

  const applyNow = (role) => {
    setSelectedRole(role);
    setShowModal(true);
  };

const submitApplication = (e) => {
  e.preventDefault();

  setShowModal(false);
  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
  }, 3000);
};

  return (
    <section className="ultra-careers"
    style={{
    backgroundImage: `url(${heroBg})`,
    backgroundPosition: "center"
  }}>

      <div className="ultra-container">

        {/* LEFT SIDE */}
        <div className="ultra-left">
          <h2>Join The Innovation Movement</h2>
          <p>
            We are building next-generation digital products for global impact.
            Be part of something extraordinary.
          </p>

          <div className="stats">
            <div>
              <h3>{counts.projects}+</h3>
              <span>Projects Delivered</span>
            </div>
            <div>
              <h3>{counts.team}+</h3>
              <span>Team Members</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="ultra-right">

          {/* FILTER TABS */}
          <div className="job-tabs">
            {["All", "Development", "Design", "Cloud", "AI"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* JOB CARDS */}
          <div className="job-list">
            {currentJobs.map((job, index) => (
              <div key={index} className="job-card">
                <h3>{job.role}</h3>
                <p>Full Time • Remote • Competitive Salary</p>
                <button onClick={() => applyNow(job.role)}>
                  Apply Now →
                </button>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="pagination">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  className={currentPage === i + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* APPLY MODAL */}
      {showModal && (
  <div className="modal-overlay">
    <div className="apply-modal">

      <div className="apply-header">
        <h3>Apply for {selectedRole}</h3>
        <span className="close" onClick={() => setShowModal(false)}>✕</span>
      </div>

      <form onSubmit={submitApplication} className="apply-form">

        <div className="form-group">
          <input type="text" required />
          <label>Full Name</label>
        </div>
        <div className="form-group">
          <input type="email" required />
          <label>Email Address</label>
        </div>
        <div className="form-group">
          <input type="tel" required />
          <label>Mobile Number</label>
        </div>
        <div className="form-group">
          <input type="number" required />
          <label>Total Experience (Years)</label>
        </div>
        <div className="form-group full">
          <input type="file" required />
        </div>
        <button type="submit" className="submit-btn">
          Submit Application →
        </button>

      </form>
    </div>
  </div>
)}

{showSuccess && (
  <div className="success-toast">
    <span className="success-icon">✔</span>
    Successfully submitted your application!
  </div>
)}

    </section>
  );
}

export default Careers;