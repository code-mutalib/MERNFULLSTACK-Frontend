import React from 'react'
import './styles/Services.css'

// Import your service assets
// import webDev from "./assets/web-development.png";
// import mobileDev from "./assets/mobile-development.jpg";
// import uiux from "./assets/uiux.png";
// import cloud from "./assets/cloud.png";
// import softwareDev from "./assets/software-dev.jpg";
// import consulting from "./assets/consulting.jpg";

const Services = () => {
     const services = [
  //   { img: webDev, title: "Web Development" },
  //   { img: mobileDev, title: "Mobile App Development" },
  //   { img: uiux, title: "UI/UX Design" },
  //   { img: cloud, title: "Cloud Solutions" },
  //   { img: softwareDev, title: "Software Development Services" },
  //   { img: consulting, title: "IT Consulting" },
  ];
  return (
    <>
     <section className="services">
      <h2 className="services-title">Our Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.img} alt={service.title} />
            <h3>{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Services