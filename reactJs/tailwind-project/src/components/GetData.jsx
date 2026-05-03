import React from 'react'
import axios from 'axios'

const GetData = () => {
     let getapiData=()=>{
          axios.get("https://fakestoreapi.com/products")
  .then(response => {
    console.log(response.data)
  })
  .catch(error => {
    console.log(error)
  });

     }
  return (
    <>
     <div> 
        
         <button onClick={getapiData}> Get data </button> 
     </div>     
    </>
  )
}

export default GetData