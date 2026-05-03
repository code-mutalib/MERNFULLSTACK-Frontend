import React, {useEffect, useState} from 'react'
//useEffect is used to fetch data from an api
//useState is used to store the data fetched from the api

const App = () => {
  const [products, setProducts] = useState([])
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => setProducts(data))
  },[])
  return (
    <>
      product lists
      {products.length}
      <br />
      {products.map(products => products.title)}
    </>
  )
}

export default App