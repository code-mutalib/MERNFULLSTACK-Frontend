var x = 2;     // Allowed
var x = 3;     // Allowed
x = 4;         // Allowed

console.log(x); // Outputs: 4

// Example 2

var x = 2;     // Allowed
const x = 2;   // Not allowed

{
// let x = 2;     // Allowed
// const x = 2;   // Not allowed
}

{
// const x = 2;   // Allowed
// const x = 2;   // Not allowed
}

// Example 3

const x = 2;     // Allowed
x = 2;           // Not allowed
var x = 2;       // Not allowed
let x = 2;       // Not allowed
const x = 2;     // Not allowed

{
//   const x = 2;   // Allowed
  x = 2;         // Not allowed
  var x = 2;     // Not allowed
//   let x = 2;     // Not allowed
//   const x = 2;   // Not allowed
}

// Example 4

const x = 2;       // Allowed

{
  const x = 3;   // Allowed
}

{
  const x = 4;   // Allowed
}

console.log(x); // Outputs: 2

// Example 5

