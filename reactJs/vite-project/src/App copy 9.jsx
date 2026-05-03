import React, {useState} from 'react'
import './App.css'

const App = () => {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")

  let submitHandler=()=>{
    e.preventDefault();
    
    if(name == 'khan' && password == 'khan@123'){
      alert(`Welcome ${name}`)
    }else{
      alert(`Theif`)
    }
  }
  return (
    <>
      <form onSubmit={e => submitHandler(e)}>

        <input type="text"
        placeholder='Enter your name'
        onChange={(e)=>{
        setName(e.target.value)
        }}
        value={name}
         />

         <input type="text"
         placeholder='Enter your passsword'
         onChange={(e)=>{
         setPassword(e.target.value)
         }}
         value={password}
          />

          <button>submit</button>
      </form>
    </>
  )
}

export default App