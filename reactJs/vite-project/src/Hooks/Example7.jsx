import React, {useState} from 'react'

const Example7 = () => {
     const [count, setCount] = useState(0);
  return (
    <>
     <button onClick={()=>{setCount(count - 1)}}>-</button>
     <span style={{margin: "0px 10px"}}>{count}</span>
     <button onClick={()=>setCount(count + 1)}>+</button>
    </>
  )
}

export default Example7