import React from 'react'
import { useState } from 'react'

const Example4 = () => {
     const[name, setName] = useState("")

  return (
    <>
     <input 
     type="text"
     value={name}
     onChange={e => setName(e.target.name)}
     placeholder='Enter your name' />
    <p>Hello, {name}</p>
    </>
  )
}

export default Example4