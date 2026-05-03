import React, {createContext} from 'react'


     //create context 
     export let ProductContext = createContext();

     // 2. Create a Provider component
     export let ProductProvider=({ children })=>{
          let company = 'redmi'
          return (
               <ProductContext.Provider value={company}>
                    {children}
               </ProductContext.Provider>
          )
     }
 


export default ProductContext