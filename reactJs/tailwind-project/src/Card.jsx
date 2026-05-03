import React from 'react'

const Card = (props) => {
  return (
    <>
     <div className='bg-gray-50 text-black flex items-center justify-between w-full px-7 py-6 rounded mb-3'>
          <img className='h-40' src={props.image}  />
          <h1 className=''>{props.category}</h1>
          <p className=''>{props.description}</p>
          <p>{props.id}</p>
          <h3>{props.price}</h3>
     </div>
    </>
  )
}

export default Card