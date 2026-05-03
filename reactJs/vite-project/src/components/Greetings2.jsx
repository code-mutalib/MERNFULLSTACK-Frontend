import React from 'react'

const Greetings2 = (isLoggedin) => {
  return (
    <div>
     {isLoggedin && <h1>Welcome back and not Ternary</h1>}
    </div>
  )
}

export default Greetings2