// Spread Operator and REST Operator

// REST
console.log('\t\tREST OPERATOR\n');
// rest parameter only used as a last parameter
let f1 = (a,b,...c)=>{
  console.log("a:",a);
  console.log("b:",b);
  console.log("c:",c);
};
f1(10,20,30,40,50,60);
// default parameter
console.log('\t\tDefault parameter\n');
let vish = (user='guest')=>{
    console.log('good mrning : ',user);
};
vish();
vish('myname');

//SPREAD
let arr = [10,20,30,40];
console.log(arr);
console.log(...arr);

console.log('\t\tCombined arrays');
let frontend = ['html','css','js'];
let backend = ['node','express','mongoDb'];
let arr2 = [...frontend,...backend];
console.log(arr2);

console.log("\t\tadding elements at last");
let subjects = ['html','sql','java','mt'];
subjects = [...subjects,'react'];
console.log(subjects);

// SPREAD operator for OBJECT
console.log('\t\tCOMBINING OBJECT USING SPREAD');
let obj1 = {
    name:'laptop',price:65000
}
console.log(obj1);
let obj2 = {...obj1,color:'Black'};
console.log(obj2);

// SHALLOW COPY & DEEP COPY
console.log('\t\tSHALLOW COPY');
let a1 = [10,20,30];
let copy = a1; // sharing the same reference
copy.push(60);
console.log(a1);
console.log(copy);