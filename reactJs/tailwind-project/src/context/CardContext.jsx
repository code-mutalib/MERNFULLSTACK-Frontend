import React, {createContext} from "react";

//creating context
export let CardContext = createContext();

//Provider
export let CardProvider=({children})=>{
     let subject=['PHP', 'SAAD', 'MAD', 'CN']
     return(
          <CardContext.Provider value={subject}>
               {children}
          </CardContext.Provider>
     )
}