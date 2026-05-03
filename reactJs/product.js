const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 },
  { id: 4, name: "Monitor", price: 300 },
  { id: 5, name: "USB Cable", price: 10 },
];

let lowPrice = products.filter(ele => ele.price<=200);
console.log(lowPrice);