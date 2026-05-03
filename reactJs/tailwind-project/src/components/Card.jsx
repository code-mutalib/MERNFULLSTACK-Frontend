import React from 'react'

const Card = (props) => {
  return (
    <>
    
    <div className='mr-7 bg-orange-400 text-black inline-block p-6 text-center rounded'>
      <img className='ml-8 h-32 w-32 rounded-full mb-3' src={props.profilephoto} alt="photo" />
      <h1 className='text-2xl font-semibold mb-4'>{props.username}</h1>
      <h4 className='text-blue-400'>{props.profession}</h4>
      <h5>{props.description}</h5>
      <button className='mt-5 bg-amber-400 text-black px-4 py-2 rounded font-medium'>Add Friend</button>
    </div>
    
    </>
  )
}

export default Card