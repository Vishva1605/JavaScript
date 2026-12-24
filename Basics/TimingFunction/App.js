console.log("Start");
// False: 0, -0, 0n, "", undefined, null, nan 
// True : positiveNumber,negativeNumber,String
if(NaN){
    console.log("How r u");
}else{
    console.log("fine");
}
console.log("end");

// Type Coercion
console.log('\n\t\tType Coercion');
// Number is converting into string
console.log(20+"30");
// converting string into number 
console.log(20-"5");
console.log(20*"30");
console.log(20/"10");

//NaN -> Not a Number
console.log('\n\tNaN');
console.log('Abc'/10);
console.log(typeof NaN);

console.log(Math.sqrt(-1));