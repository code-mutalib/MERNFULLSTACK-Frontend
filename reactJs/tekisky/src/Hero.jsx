import React from 'react'
import './styles/Hero.css'

const Hero = () => {
  return (
    <>
     <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Tekisky Private Limited</h1>
          <p>
            Elevate your business with Tekisky Pvt Ltd’s bespoke software
            solutions. Experience the transformative power of our innovative
            technology and dedicated support. Partner with us to unlock new
            heights of success and thrive in the dynamic digital landscape.
          </p>
          <p>
            Explore our range of services designed to meet your specific needs,
            including custom software development, web and mobile app solutions,
            cloud services, and expert IT consulting.
          </p>
          <button className="hero-btn">Contact Us</button>
        </div>

        <div className="hero-image">
          <img src={'https://tekisky.com/assets/Coding%20workshop-amico-Cz2rCKC9.svg'} alt="Tekisky illustration" />
        </div>
      </div>
    </section>
    </>
  )
}

export default Hero