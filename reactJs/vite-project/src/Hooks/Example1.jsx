import React, {useState} from 'react'

const Example1 = () => {
  const [count, setCount] = useState(0)
  let inCount=()=>{
    setCount(count + 1)
  }
  return (
    <>
      <h2>Count : {count}</h2>
      <button onClick={inCount}>click me</button>
    </>
  )
}

export default Example1