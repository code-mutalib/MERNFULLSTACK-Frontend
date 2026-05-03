let isLoggedin = 1; //if 0 loggedout, and 1 is login

/*
if (isLoggedin == 1) {
     document.write("login");
} else {
     document.write("logout");
}
*/

// Ternary operator

let option = isLoggedin == 1 ? "login" : "logout";
//            condition         True      False
     document.write(option);
// Note : ternary operator should be used in single if-esle statement . it cannot be in nested or multiple if-else statment