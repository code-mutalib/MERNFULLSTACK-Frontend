import {obj} from "./user.js"
console.log('Destructuring');
console.log(obj.name);
console.log(obj.empId);
console.log(obj.salary);

console.log('ES-6');
let {name:n, empId:e, salary:s} = obj;
console.log(n);
console.log(e);
console.log(s);