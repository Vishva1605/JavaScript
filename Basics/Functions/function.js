// #  Named Functions
function add(){
    console.log(20+30);
}
add();
// 1. Functions with Parameter
function sub(a,b){
    console.log(`Subtraction of ${a} and ${b} is ${a-b}`);
}
sub(50,20);
// 2. Functions with return
function multiply(a,b){
    return a*b;
}
console.log(multiply(5,6));
//-------------------------------------------------------------------------------------
// ## Anonymous Functions :
// any function without name is called as anonymous function, hence it is not possible to overcome this we go for "functions with expressions".

// function (){
//
// }
// convert binary into decimal
// convert decimal into binary
//1001 = 9,1010 = 10
//-------------------------------------------------------------------------------------
// ### Functions with Expressions

let adds = function (){
    console.log("I am Adds Function");
}
adds();
//-------------------------------------------------------------------------------------
// #### Arrow Function

let subs = (a,b) => {
    console.log("I am Subtraction Function");
    return a-b;
}
console.log(subs(5,3));
// GCD (2 methods) : (7,8) , (9,12);
// LCM : [a*b = gcd(a,b)*lcm(a,b)], let [lcm(a,b) = a*b/gcd(a,b)] | (9,12)