import React from 'react'

const App = () => {
  let user = "sonu"
  let sayGreet=()=>{
    console.log(`Hello ${user}`);
    user = "monu"
    console.log(`hello ${user}`);
  }
  return (
    <>
      my name is {user}<br/> <br></br>  {/*user varaible in react fragment will change it's value because of it's a stateless function */}
      <button onClick={sayGreet}>Click me </button>
    </>
  )
}

export default App