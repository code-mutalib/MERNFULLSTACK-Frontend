import React from 'react'

const App = () => {
  let submitHandler=(e)=>{
    e.preventDefault(); // this function prevent the default behaviour 
    console.log(`Hello!`);
  }
 
  return (
    <>
     <form onSubmit={
      (e)=>{  // event object short for (e)
        submitHandler(e) // calling submitHandler function
      }
     }>
      <input type="text" placeholder='Enter Name' />
      <button>submit</button>
     </form>
    </>
  )
}

export default App