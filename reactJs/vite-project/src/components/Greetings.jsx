import React from 'react'

const Greetings = ({isLoggedin}) => {
     if(isLoggedin){
          return(<h1>Welcome back</h1>)
     }else{
          return(<h1>Please enter password</h1>)
     }
  
}

export default Greetings