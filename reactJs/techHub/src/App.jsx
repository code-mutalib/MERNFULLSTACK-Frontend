import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-custom fixed-top">
        <div className="container-fluid container">
          <a className="navbar-brand" href="index.html">
            TECH HUB
          </a>
          <button
            className="navbar-toggler toggle-custom"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <a className="nav-link" href="index.html">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="about.html">
                  About us
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="services.html"
                  id="servicesDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Services
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="web-dev.html">
                      Web Development
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="seo.html">
                      SEO & Digital Marketing
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="app-dev.html">
                      Mobile App Development
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="software-dev.html">
                      Software Development
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="branding.html">
                      Logo, Branding & Media
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="trainings.html">
                  Trainings
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="products.html">
                  Products
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="contact.html">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero mb-5">
        <div className="hero-text">
          <h5>HI, WE ARE</h5>
          <h1>TECH HUB</h1>
          <p>
            Ultimate solution to make stunning web & mobile app landing around the world.  
            We give you easy access to a BILLION USERS on a click.
          </p>
          <a href="about.html" className="btn-custom">
            About More
          </a>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4072/4072138.png"
            alt="Tech Illustration"
            width="350"
          />
        </div>
      </section>

      {/* Our Process Section */}
      <section className="process-section">
        <div className="row align-items-center">
          <div className="col-lg-4 process-title mb-5">
            <h2>
              Our Process To<br />
              Get Things<br />
              Next Level
            </h2>
            <a href="#" className="btn-custom">
              Know More →
            </a>
          </div>
          <div className="col-lg-8">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="process-card">
                  <div className="process-icon">💬</div>
                  <h5>Meet & Agree</h5>
                  <p>
                    The first step in the development process is simply getting a brief 
                    description of your project needs. Our first meeting will be an 
                    agreeable time to discuss priorities & project needs.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="process-card">
                  <div className="process-icon">💡</div>
                  <h5>Idea & Concept</h5>
                  <p>
                    To bring an idea is not a big thing, how to execute that idea 
                    is very important. Our team masters the conceptualisation 
                    for a perfect execution plan.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="process-card">
                  <div className="process-icon">✏️</div>
                  <h5>Design & Creativity</h5>
                  <p>
                    Our graphics designers have experience in trending design. 
                    With optimised and minimalistic code, websites run fast, scalable and robust.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="process-card">
                  <div className="process-icon">⬇️</div>
                  <h5>Build & Install</h5>
                  <p>
                    Final delivery ensures successful launch of the website. 
                    Our pillars dedicate their 100% time for a smooth project delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 about-img">
              <img
                src="https://dreamwebies.com/assets/img/video.gif"
                alt="About Us"
              />
            </div>
            <div className="col-md-6">
              <h5>About Us</h5>
              <h2>The #1 Web Development Company</h2>
              <p>
                Websites. Well designed and delivered on time. Looking for such one? We start by identifying your needs and define a conversion goal.  
                After analyzing your needs, we design a website structure and create a wireframe with expected information architecture.  
                Thereafter, the final layouts are designed based on the wireframe, your brand guidelines. We always keep the UX/UI in mind.
              </p>
              <a href="about.html" className="btn btn-primary">
                Know More
              </a>
            </div>
          </div>
        </div>
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </section>

      {/* Services Section */}
      <div className="container py-5">
        <h2 className="text-center mb-1">Our Services</h2>
        <p className="text-center mb-5">Discover The Service We Provide</p>
        <div className="row g-4">
          {[
            { icon: 'fa-code', title: 'Website Development', desc: 'Your website is an instrument that takes your business to the next level and web development is the founding pillar on which your website is built!' },
            { icon: 'fa-mobile-alt', title: 'Mobile App Development', desc: 'Mobile apps help improve ease of use and increase engagement. No doubt, mobile is everyone’s top basic need.' },
            { icon: 'fa-laptop-code', title: 'Software Development', desc: 'We customize renowned ERPs in the market to best suit your business and also build custom ERP from scratch.' },
            { icon: 'fa-paint-brush', title: 'UI / UX Design', desc: 'We emphasize on “what” is told & “how” it is told to create an everlasting impression on your customers.' },
            { icon: 'fa-bullhorn', title: 'Media / Branding / Promotion', desc: 'From logo design to print collaterals, we help your business stand out against competitors.' },
            { icon: 'fa-chart-line', title: 'SEO / Backlinking', desc: 'Your website needs to be found when people search. We ensure that you are always on top.' },
          ].map((service, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="service-card">
                <i className={`fas ${service.icon}`}></i>
                <h5>{service.title}</h5>
                <p>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Section */}
      <div className="section-custom">
        <section className="skill-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="skill-title">We are Skilled</h2>
                <p className="skill-description">
                  We are Skilled professionals and we offer every client the best solutions that are trending in the IT Industry.
                </p>
                {[
                  { name: 'JavaScript', percent: 90 },
                  { name: 'React JS', percent: 85 },
                  { name: 'Python', percent: 93 },
                  { name: 'MongoDB', percent: 99 },
                ].map((skill, idx) => (
                  <div className="skill-box" key={idx}>
                    <div className="skill-label">
                      <span>{skill.name}</span>
                      <span>{skill.percent}%</span>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: `${skill.percent}%` }}
                      >
                        {skill.percent}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="col-md-6 text-center">
                <img
                  src="https://dreamwebies.com/assets/img/our-skill.png"
                  alt="Skill Image"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stats Section */}
      <section className="stats-section mb-5">
        {[
          { icon: 'fa-thumbs-up', number: '160+', label: 'Projects Complete' },
          { icon: 'fa-smile', number: '100+', label: 'Happy Customers' },
          { icon: 'fa-mug-hot', number: '143+', label: "Skilled Employee's" },
          { icon: 'fa-square-check', number: '123+', label: 'Satisfied Customers' },
        ].map((stat, idx) => (
          <div className="stat-box" key={idx}>
            <i className={`fa-solid ${stat.icon}`}></i>
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h4 className="mb-3">TECH HUB</h4>
              <p>
                Tech Hub have much planned for the future, working with great clients and continued software development. 
                If you'd like to join our team, then we'd also love to hear from you.
              </p>
              <div className="social-icons">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="col-md-3">
              <h5>Services</h5>
              <ul>
                <li><a href="web-dev.html">Web Development</a></li>
                <li><a href="seo.html">SEO & Digital Marketing</a></li>
                <li><a href="app-dev.html">Mobile App Development</a></li>
                <li><a href="software-dev.html">Software Development</a></li>
                <li><a href="branding.html">Logo, Branding & Media</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5>Contacts</h5>
              <p>
                <strong>Phone:</strong> +91 9284732889 <br />
                +91 9422186415
              </p>
              <p><strong>Email:</strong> mutalib9284@gmail.com</p>
              <p><strong>Address:</strong> kailash Nagar, Nanded, MH-431605</p>
            </div>
            <div className="col-md-3">
              <h5>Newsletter</h5>
              <form>
                <input type="email" placeholder="Mail Id" required />
                <button type="submit" className="btn-subscribe">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <a href="#">Sitemap</a> | 
            <a href="#">Terms of use</a> | 
            <a href="#">Privacy Policy</a> <br />
            Copyright © 2025 All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
