import React from 'react'
import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <>
     <div>
          <nav>
               <ul>
                    <li><Link to={'/'}>Home</Link> </li>
                    <li><Link to={'/services'}>Services</Link> </li>
                    <li><Link to={'/products'}>Our product</Link> </li>
                    <li><Link to={'/courses'}>Courses</Link> </li>
               </ul>
          </nav>
     </div>
    </>
  )
}

export default Header