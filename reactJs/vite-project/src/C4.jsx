import React from 'react'
import './styles/C4.css'

const offer = [
     {product:"OnePlus 13R", info:"Flagship", price:"35000"},
     {product:"OnePlus 13R", info:"Flagship", price:"35000"},
     {product:"OnePlus 13R", info:"Flagship", price:"35000"},
     {product:"OnePlus 13R", info:"Flagship", price:"35000"},
     {product:"OnePlus 13R", info:"Flagship", price:"35000"},
]
const C4 = () => {
  return (
    <>
  <div className="app">
    <div className="offer-list">
      {offer.map((item, index) => (
        <div className="offer-item" key={index}>
          <div className="offer-item-info">{item.info}</div>
          <div className="offer-item-price">{item.price}</div>
          <div className="offer-item-product">{item.product}</div>
          <div className="offer-item-button"><button>Buy Now</button></div>
          <div className="offer-item-button"><button>Add to Cart</button></div>
        </div>
      ))}
    </div>
  </div>
    </>
  )
}

export default C4