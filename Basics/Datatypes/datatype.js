console.log("\t\tVariables in Javascript");
//1. var keyword

var sname;          //v.d (variable declaration) allowed
sname = "arun";     //v.i (variable initialisation) allowed
console.log(sname);
var sage = 13;      //v.d.i allowed
console.log(sage);
sage = 15;          //v.r.i (variable reinitialization) allowed
console.log(sage);
var sname;          //v.rd (variable redeclare) allowed
console.log(sage);


//2. let keyword

let ename;          //v.d allowed
ename = "maala";    //v.i allowed
console.log(ename);
let eid = 101;      //v.d.i allowed
eid = 202;          //v.r.i allowed
console.log(eid);
// let ename;       //v.rd not allowed

console.log("Datatype in Javascript.");

//----------------------------------------------------------------------

// Variable Hoisting : If we try to access any variable before its declaration, if the variable is declared by using var keyword, the declaration part will be moving to the top.
// var a;
// console.log(a);
// let b;
// console.log(b);
// var c = 20;
// console.log(c);
// let d = 20;
// console.log(d);
// console.log(z); // error: it is not defined.
console.log(a);
var a; // var a ; console.log(a) = undefined;
// console.log(b); // error : b is not accessed before initializing.
// let b;
console.log(e); // var e ; console.log(e) = undefined;
var e = 20;
console.log(e);
// console.log(b);  // error : b is not accessed before initializing.
// let b = 10;

//1.primitive datatype : 

//1.number (integer,double,float)
let sal = 10_000.90;
let age = 21;
// console.log(sal+" || "+age);
console.log(sal,age);
console.log(typeof sal);
console.log(typeof age);
console.log("________________________");
//2.String 
// In Javascript we dont have the concept of Character.
// we can make string with both ''or""or``
let company_name = "abc company"; // doesn't support multiline string
console.log(typeof company_name);
let gender = 'Male'; // doesn't support multiline string
console.log(typeof gender);
let aboutemp = `he 
is
hardworking 
and smart`; // supports multiline string
console.log(typeof aboutemp);
//String Interpolation or String Template literals
// Accessing the variable inside the string with the help of $ and {} is called as String interpolation, we must use backtick ``.
let num1 = 10;
let num2 = 20;
let sum = num1+num2;
// console.log("Addition of "+num1+" and ",num2," is ",sum);
console.log(`The addition of ${num1} and ${num2} is ${sum}`);
console.log("________________________");

//3.Boolean
let isPlayer = false;
let isMarried = true;
console.log(typeof isPlayer,`\n`,typeof isMarried);
//4.UnDefined
let wifeName;
// Any varibale which is declared but not defined is called as undefined datatype.
console.log(typeof wifeName); // undefined
console.log(wifeName) // undefined
//5.Null
let phone = null;
console.log(typeof phone); // object
console.log(phone); // null
//6.BigInt
let tooMuchSal = 123456789009876543211234567890n;
console.log(tooMuchSal);
console.log(typeof tooMuchSal);


//Non-Primitive Datatype
//1. functions/methods
//2. arrays
//3. objects


// const  
const pi = 3.14;
// const a; 
// pi = 15.4;
// const pi;
//Declaration is not possible. reinitalization & redeclaration is not possible.
//w need to declare & initalize the variable and value at the same time.
