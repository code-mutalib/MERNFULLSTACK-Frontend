import React, {createContext} from "react";

//Creating context
export let UserContext = createContext()

//2. Create a Provider component
export let UserProvider =({children})=>{
     let user={
          name : 'Abdul Mutalib',
          email : 'fakemail123@gmail.com',

     }
     return(
          <UserContext.Provider value={user.name}>
               {children}
          </UserContext.Provider>
     )
}