// Array Method 
// map()

let scores = [10,20,30,40,50]

// scores.map((element, index, array)=>{})  //Syntax of map()  

scores.map((element, index, array)=>{ //map method is used to iterate over an array and create a new array by applying a function to each element
     // console.log(element);
     // console.log(index);
     // console.log(array);
})  


//used for
//create a new array and double its value
let double = scores.map((ele)=>{
     return ele*2;
})
// console.log(double);

let compact = scores.map(ele => ele*2) //arrow function shorthand
console.log(compact);



