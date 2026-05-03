import React, {useContext} from 'react'
import { UserContext } from './context/UserContext'

const User1 = () => {
     let user = useContext(UserContext)
  return (
//     <div>User1</div>
    <p>{user}</p>
  )
}

export default User1