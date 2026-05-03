import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Services from './Services'
import Offering from './Offering.jsx'
// import WhyChoose from './WhyChooseUS'
import Contact from './Contact'

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Services></Services>
      <Offering></Offering>
      {/* <WhyChoose></WhyChoose> */}
      <Contact></Contact>
    </>
  )
}

export default App
