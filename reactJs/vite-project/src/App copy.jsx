import React from 'react'
import C1 from './C1'
import C2 from './C2'
import C3 from './C3'
import C4 from './C4'

function App()  {
  return (
    <>
    <p>Props</p>
    {/* <C1></C1> */}
    <C1 name="Redmi" price="15000" discount="10%" ></C1>
    ------------------------------------------
    <C1 name="POCO" price="20000" discount="20%" ></C1>
    ------------------------------------------
    <C2 name="VIVO" price="26000" discount="30%" ></C2>
    

    <C3></C3>
    <C4></C4>
    </>
  )
}

export default App