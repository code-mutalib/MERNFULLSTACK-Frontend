import React from 'react'

const Navbar = () => {
  return (
    <>
      <header className="navbar">
           <div className="navbar-container">
             {/* Logo Section */}
             <div className="logo-section">
               <img
                 src={tekiskyLogo}  // replace with your actual logo path
                 alt="Tekisky Logo"
                 className="logo-img"
               />
               
             </div>
     
             {/* Hamburger Menu Button */}
             <div
               className={`hamburger ${menuOpen ? "open" : ""}`}
               onClick={() => setMenuOpen(!menuOpen)}
             >
               <span></span>
               <span></span>
               <span></span>
             </div>
     
             {/* Navigation Links */}
             <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
               <a href="#" className="active" onClick={() => setMenuOpen(false)}>
                 Home
               </a>
               <a href="#" onClick={() => setMenuOpen(false)}>Services</a>
               <a href="#" onClick={() => setMenuOpen(false)}>Our Product</a>
               <a href="#" onClick={() => setMenuOpen(false)}>Trainings</a>
               <a href="#" onClick={() => setMenuOpen(false)}>Tekisky Consultancy</a>
               <a href="#" onClick={() => setMenuOpen(false)}>About Us</a>
               <a href="#" onClick={() => setMenuOpen(false)}>Contact Us</a>
             </nav>
           </div>
         </header>
    </>
  )
}

export default Navbar