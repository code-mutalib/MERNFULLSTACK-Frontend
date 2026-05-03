import React, {useState} from 'react'

const App = () => {
  const [name, setName] = useState("")

  let submitHandler=(e)=>{
    e.preventDefault();
    console.log(`Hello!`);
    alert(name)
  }
 
  return (
    <>
     <form onSubmit={
      (e)=>{  
        submitHandler(e) 
      }
     }>
      <input type="text" 
      onChange={(e)=>{
        console.log(`user enter value`);
        console.log(e.target.value);
        setName(e.target.value)
      }}
      placeholder='Enter Name' 
      value={name}
       />
      <button>submit</button>
     </form>
     <p>Hello {name} </p>
    </>
  )
}

export default App