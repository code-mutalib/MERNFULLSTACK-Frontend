import React, {useEffect, useState} from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0)
  // it execute every time a component is mounted, updated or unmounted
  useEffect(()=>{
    console.log('Hello');
  }, []) //[] is called dependency array
  return (
    <>
      <h1>Hello</h1> <br />
      <button onClick={()=>{setCount(count+1)}}>increase</button>
      <p>{count}</p>
      <button onClick={()=>{setCount(count-1)}}>decrease</button>
    </>
  )
}

export default App