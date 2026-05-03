import React, {useEffect, useState} from 'react'
import './App.css'

const App = () => {
  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  // it execute every time a component is mounted, updated or unmounted
  useEffect(()=>{
    console.log('Hello');
  }, [count1]) //if we pass count1 in dependency array then useEffect will execute only when count1 changes
  return (
    <>
      <h1>Hello</h1> <br />
      <p>{count1}</p>
      <button onClick={()=>{setCount1(count1+1)}}>increase</button>
      <p>{count2}</p>
      <button onClick={()=>{setCount2(count2-1)}}>decrease</button>
    </>
  )
}

export default App