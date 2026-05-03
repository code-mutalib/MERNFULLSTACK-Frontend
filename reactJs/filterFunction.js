//Filter ()
let num = [2,5,6,7,8,10,11]
let even = num.filter((element, index, array)=>{ //filter method is used to create a new array with all elements that pass the test implemented by the provided function
     if(element%2==0){ //check even number
          return true;
     }else{
          return false
     }
})
console.log(even); 


//filter method shortcut/compact way
let compact = num.filter(ele => ele%2==0)
console.log(compact);