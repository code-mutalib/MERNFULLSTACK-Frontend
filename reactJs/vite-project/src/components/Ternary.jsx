import React from 'react'

const Ternary = ({isLoggedin}) => {
  return (
    <>
     <div>
          Greeting
          {isLoggedin ? <h1>Welcome Back</h1> : <h1>Sign in</h1>}
     </div>
    </>
  )
}

export default Ternary