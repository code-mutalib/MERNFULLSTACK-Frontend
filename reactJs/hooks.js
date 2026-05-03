//for understanding useState hook
// let cars=["i10",'nano']
// let [c1,c2]=cars


function getCars(){
     return ["audi","BMW"] // returns an array of car names 
}
//let [c1, c2] //destructuring of array elements using es6

 // function that returns an array of car names
let [c1,c2]=getCars() // destructuring assignment to assign array elements to variables 
console.log(c1,c2); // Output: audi BMW





// Example of destructuring with objects
function getUser(){
     return {
         id: 1,
         name: "John Doe",
         age: 30
     }
}
let {id,name,age}=getUser()
console.log(id,name,age); // Output: 1 John Doe 30