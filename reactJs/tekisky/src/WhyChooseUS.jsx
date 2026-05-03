import React from "react";
import "./WhyChoose.css";
import whyImgage from "./images/why-choose.png"; // <-- Add your image here

const WhyChoose = () => {
  return (
     <>
    <section className="why-choose">
      <h2 className="why-title">Why Choose Tekisky ?</h2>

      <div className="why-container">
        <div className="why-image">
          <img src={whyImgage} alt="Why Choose Tekisky" />
        </div>

        <div className="why-text">
          <div className="why-point">
            <h3>Industry Expertise:</h3>
            <p>
              With experience serving various domains including Ed-Tech,
              E-commerce, Healthcare, and more, Tekisky brings
              industry-specific expertise to the table. This enables them to
              understand the unique challenges and requirements of different
              sectors and tailor solutions accordingly.
            </p>
          </div>

          <div className="why-point">
            <h3>International Reach:</h3>
            <p>
              Tekisky places great emphasis on building and maintaining
              partnerships with distinguished international partners. This
              global network allows them to access cutting-edge technologies
              and deliver tailored solutions to customers worldwide.
            </p>
          </div>

          <div className="why-point">
            <h3>Mission and Vision:</h3>
            <p>
              We prioritize client satisfaction and work closely with you to
              deliver innovative, scalable, and sustainable digital solutions
              that align with your mission and business objectives.
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default WhyChoose;
