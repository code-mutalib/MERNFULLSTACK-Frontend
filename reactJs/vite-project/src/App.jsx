import React from 'react'
import { useState } from 'react'

const App = () => {
  const [userName, setUserName] = useState('')
  let SubmitEventHandler=(e)=>{
    e.preventDefault()
    setUserName('')
    console.log(userName);
  }
  return (
    <>
    <form onSubmit={(e)=>{SubmitEventHandler(e)}}>
      <input type="text"
      placeholder='Enter your name'
      value={userName}
      onChange={(e)=>{
        setUserName(e.target.value)
      }}
       />

       <button>Submit</button>
    </form>
    </>
  )
}

export default App