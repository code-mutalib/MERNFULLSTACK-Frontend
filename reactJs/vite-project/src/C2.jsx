import React from 'react'

const C2 = ({name,price,discount}) => {
  return (
    <>
    {/* This done through distructuring of props(is an object)*/}
    <div>
     <p>product : {name} </p>
     <p>price : {price} </p>
     <p>discount : {discount} </p>
    </div>
    </>
  )
}

export default C2