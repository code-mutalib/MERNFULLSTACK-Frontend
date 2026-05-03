import React,{useState} from 'react'

const Example6 = () => {
     const [user, setUser] = useState({name : "" ,  age: ""})
  return (
    <>
     <input
     placeholder='Name'
     onChange={(e)=>{setUser({...user, name : e.target.value})}} 
     />

     <input 
     placeholder='Age'
     onCanPlay={(f)=>{setUser({...user, age : f.target.value})}} 
     />
     
     <p>{user.name} is {user.age} years old</p>
    </>
  )
}

export default Example6