import React, {useState, useEffect} from 'react'
// import 'Card.css'

const Card = () => {
     const [products, setProducts] = useState([]);      // API data store hota 
     const [search, setSearch] = useState("");   //

     useEffect(() => {
     fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data)); 
  }, []);

     const filteredProducts = products.filter((item) =>
     item.title.toLowerCase().includes(search.toLowerCase())
);
  return (
    <>
     <div className="container">
      <h1>Product Store</h1>

      <input
        type="text"
        placeholder="Search for a product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="card-row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h2>{item.title}</h2>
              <p className="price">${item.price}</p>
            </div>
          ))
        ) : (
          <p className="no-result">No products found.</p>
        )}
      </div>
    </div>
    </>
  )
}

export default Card