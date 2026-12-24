console.log("Start");
console.log("how r u");
// 1. setTimeout() -> used to execute the comments after the particular time.
setTimeout(()=>{console.log("Welcome to Timing Function")},5000);
//or
let add = ()=>{console.log("I am Addition")};
setTimeout(add,3000);

// 2. setInterval() -> used to execute the comments continuously by mentioned time interval.
let interval = setInterval(()=>{console.log("I am Interval")},1000);
setTimeout(()=>{
    clearInterval(interval); 
},5000);
for(let i=1;i<=5;i++){
    console.log("i value is",i);
}
console.log("end");

// 3. clearTimeout() -> used to terminate the setTimeout();
let t1 = setTimeout(()=>{console.log("JavaScript")},2000);
clearTimeout(t1);

// 4. clearInterval() -> used to terminate the setInterval();
let t2 = setInterval(()=>console.log('\t\tHI'),1000); 
clearInterval(t2);