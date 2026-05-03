import React, {useState} from 'react'

const App = () => {
  let [admin, useAdmin] = useState("Furqan")
  let changeAdmin=()=>{
    // admin = "mutalib"
    console.log(admin);
    // useAdmin("atif")
    console.log(admin);
    useAdmin("kalam")
  }
  return (
    <>
      my name is {admin}<br/> <br></br>  {/*user varaible in react fragment will change it's value because of it's a stateless function */}
      <button onClick={changeAdmin}>Click me </button>
    </>
  )
}

export default App