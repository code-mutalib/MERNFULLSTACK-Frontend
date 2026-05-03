let age = 18;
let haveVoterId = prompt("Do you have Voter");

if (age>=18) {
     if (haveVoterId == 'Yes') {
          console.log("You can Vote");
     } else {
          console.log("Make an Voter Id");
     }
} 
else{
     console.log("You cannot vote");
}