import React from 'react'
import './styles/Navbar.css'

const Navbar = () => {
  return (
    <>
     <header className="tekisky-navbar">
      <div className="tekisky-container">
        <div className="tekisky-logo">
          <div className="logo-icon">❯</div>
          <div className="logo-text">
            <span className="brand">TEKISKY</span>
            <span className="tagline">Your Technology Partner</span>
          </div>
        </div>

        <nav className="tekisky-links">
          <a href="#home" className="active">Home</a>
          <a href="#services">Services</a>
          <a href="#product">Our Product</a>
          <a href="#trainings">Trainings</a>
          <a href="#consultancy">Tekisky Consultancy</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </div>
    </header>
    </>
  )
}

export default Navbar