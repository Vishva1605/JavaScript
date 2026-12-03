// IIFE -> Immediate Invoke Function Expression
console.log("I am IIFE Function");
(
    function () {
        console.log("I am IIFE");
    }
)
();

(
    function (port) {
        console.log("server is connected on the port number : "+port);
    }
)(2216171);

// Function Currying;

// function add(a,b,c){
//     return a+b+c;
// }
// add(1,2,3);
function add(a){
    return function (b){
        return function (c){
            return a+b+c;
        }
    }
}
let total = add(1)(2)(3);
console.log(total);
function mul(a){
    return function (b){
        return function (c){
            return a*b*c;
        }
    }
}
total = mul(1)(2)(3);
console.log(total);

// let multiply = (a) => {
//     return (b) => {
//         return (c) => {
//             return a * b * c;
//         }
//     }
// };
// OR
let multiply = a => b => c => a * b * c;
console.log(multiply(1)(2)(3));