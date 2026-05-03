import React from 'react'
import { useState } from 'react'

const Example9 = () => {
     const [Count, setCount] = useState(0)
  return (
    <>
     <h2>Count : {Count}</h2>
     <button onClick={()=>setCount(Count - 1)}>-</button> <button onClick={()=>setCount(Count + 1)}>+</button>
    </>
  )
}

export default Example9