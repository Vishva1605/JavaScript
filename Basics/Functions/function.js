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
//-------------------------------------------------------------------------------------
// ##### Nested Function

console.log("\t\t\tNested Function");
let outer = () => {
    console.log("I am Outer Function");
    let inner = () => {
        console.log("I am Inner Function");
    }
    inner();
}
outer();
//-------------------------------------------------------------------------------------
// Chumma oru Concept ; **
// Lexical Scoping : Outer Function variable can be accessed by inner function but inner function variable cannot be accessed by outer function.
console.log("\t\t\tLexical Scoping");
let parent = () => {
    console.log("\t\tI am parent function");
    let bike = 'RE';
    let flat = "3BHK";
    console.log(`Bike name is ${bike}`);
    let child = () =>{
        console.log("\t\tI am a child function");
        let phone = "samsung";
        let laptop = 'apple';
        console.log(`Flat size is ${flat}`);
        console.log(`Phone name is ${phone}`);
        console.log(`Laptop name is ${laptop}`);
    }
    // console.log(phone);
    child();
}
parent();

// ###### Higher Order Function & CallBack Function;
//  higher order function : A function which is having Function as an argument or parameter is called as higher order function.
// Callback function : The function which is passed as a argument is called Callback function .
let hai = (a /*higher order function*/) => {
    a();
}
hai(()=>{console.log("how r u");} /*callback function*/ );
