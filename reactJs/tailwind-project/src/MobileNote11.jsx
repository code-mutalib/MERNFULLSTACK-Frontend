import React, { useContext } from 'react'
import ProductContext from './context/ProductContext'

const MobileNote11 = () => {
     let company = useContext(ProductContext)
  return (
    <>
    <div>Mobile Note11</div>
    <p>{company}</p>
    </>
  )
}

export default MobileNote11