import React from 'react'
import { useState } from 'react'

const Example3 = () => {
     const[color, setColor] = useState("red")
  return (
    <>
     <div style={{backgroundColor : color, padding : 20}}></div>
     <p>The background Color {color}</p>
     <button onClick={() => setColor("blue")}>Blue</button>
     <button onClick={() => setColor('green')}>Green</button>
    </>
  )
}

export default Example3