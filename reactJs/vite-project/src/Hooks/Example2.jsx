import React from 'react'
import { useState } from 'react'

const Example2 = () => {
     const [isVisible, setIsVisible] = useState(true);
     
  return (
    <>
     <button onClick={()=>{setIsVisible(!isVisible)}}>Toggle</button>
     {isVisible && <p>Hello! I am Visible</p> }
    </>
  )
}

export default Example2