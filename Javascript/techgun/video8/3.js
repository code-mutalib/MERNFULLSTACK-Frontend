let age = 15;
// let age = prompt('Enter your age');
let haveVoterId = "No";
// let haveVoterId = prompt("Do you have Voter Id");

if (age>=14 && haveVoterId == 'Yes') {

     alert("You can Vote!");

} else if(age>=14 && haveVoterId != 'Yes'){

     alert("First make a voter Id");

} else{

     alert("You cannot vote");

}