import React from "react";
import "./styles/Offering.css";

// Import your images
import innovationImg from "./assets/innovation.svg";
import expertTeamImg from "./assets/expert-team.svg";

const Offerings = () => {
  return (
    <section className="offerings">
      <h2 className="offerings-title">Offerings</h2>

      <div className="offering-card">
        <div className="offering-img">
          <img src={innovationImg} alt="Innovative Solutions" />
        </div>
        <div className="offering-text">
          <h3>Innovative Solutions</h3>
          <p>
            We provide cutting-edge solutions to modernize your business
            processes. Our innovative approaches ensure that your business stays
            ahead of the curve. From AI-driven automation to scalable cloud
            solutions, we cater to diverse industry needs. Whether you require
            digital transformation, cybersecurity enhancements, or advanced
            analytics, our solutions are designed to optimize efficiency and
            drive growth.
          </p>
        </div>
      </div>

      <div className="offering-card reverse">
        <div className="offering-text">
          <h3 className="offering-title">Expert Team</h3>
          <p>
            Our team of experts is dedicated to delivering top-quality services.
            With years of experience in the industry, we ensure that every
            project is executed to perfection. We specialize in software
            development, IT consulting, and project management. Our collaborative
            approach and deep technical expertise enable us to tackle complex
            challenges and deliver sustainable solutions.
          </p>
        </div>
        <div className="offering-img">
          <img src={expertTeamImg} alt="Expert Team" />
        </div>
      </div>
    </section>
  );
};

export default Offerings;
