const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 },
  { id: 4, name: "Monitor", price: 300 },
  { id: 5, name: "USB Cable", price: 10 },
  { id: 6, name: "Doggle", price: 500 },
  { id: 7, name: "Desk", price: 100 },
];

let allPrice = products.reduce((accumulator, currentValue)=>{
     return accumulator + currentValue.price
}, 0)
console.log(allPrice);