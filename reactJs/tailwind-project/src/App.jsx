import React, { useState } from 'react'
import axios from 'axios'
import Card from './Card'
import './App.css'

const App = () => {
  const [data, setData] = useState([])

  const getData = async () => {
    const responce = await axios.get('https://fakestoreapi.com/products')
    const data = responce.data
    setData(responce.data)
    console.log(data);
  }
  return (
    <>
     <button onClick={getData}>getData</button>
     <div className='p-5 mt-5 bg-gray-950'>
      {data.map((elem,ind)=>{
        return <Card key={ind} image={elem.image} category={elem.category} description={elem.description} id={elem.id} price={elem.price} />
      })}
    </div>
    </>
  )
}

export default App