import React, {useState} from 'react'

const App = () => {
  let [user, useUser] = useState("sonu")
  // let user = "sonu"
  let sayGreet=()=>{
    console.log(`Hello ${user}`);
    // user = "monu"
    console.log(`hello ${user}`);
    
    useUser("monu") //it is used to change the value of user in react fragment
  }
  return (
    <>
      my name is {user}<br/> <br></br>  {/*user varaible in react fragment will change it's value because of it's a stateless function */}
      <button onClick={sayGreet}>Click me </button>
    </>
  )
}

export default App