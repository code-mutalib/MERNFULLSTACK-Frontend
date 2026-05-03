let scores = [10,20,30,40,50]

let total = scores.reduce((accumulator, currentValue, index, array)=>{ //reduce method takes a callback function and an optional initial value
     return accumulator + currentValue //sum of all elements 
},7) //7 is the initial value of accumulator
console.log(total); // Output: 157

// Explanation: 
// Initial value of accumulator is 7
// The reduce function iterates over each element in the array, adding it to the accumulator.
// The final result is the sum of all elements plus the initial value.

// Calculation steps:
// 7 (initial value) + 10 = 17
// 17 + 20 = 37
// 37 + 30 = 67
// 67 + 40 = 107
// 107 + 50 = 157