// import {x, y as b, add as sum, person} from './1.js'
// console.log(x);
// console.log(b);  // if both files have same variables then we can use an alias 

// let result=sum(10,20)
// console.log(result);

// console.log(person);

// import { car } from './1.js';
// console.log(car);



import * as obj from './1.js'  //used when you want to import whole module
console.log(obj.x);
console.log(obj.y);

import add from './1.js' //used if only one function you want to import
console.log(add);  //


// let result = obj.add(10,20)
// console.log(result);

console.log(obj.person);
console.log(obj.car);