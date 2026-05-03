import React from 'react'

const C1 = (props) => {
  return (
    <>
    <div>
     {/* <p>product : Redmi</p>
     <p>Price : 15000/-</p>
     <p>Discount : 10%</p> */}
     </div>

{/* this is props */}
    <div>
     <p>product : {props.product}</p>
     <p>Price : {props.price}</p>
     <p>Discount : {props.discount}</p>
    </div>
    </>
  )
}

export default C1