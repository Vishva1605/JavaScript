console.log('\t\tDestruction'); // accessing the object variable without object name;
let emp = {
    eid:101,
    ename:'john',
    age:30,
    isMarried:true,
    sal:25000,
    dept:'HR',
    skill:['english','excel'],
};
console.log(emp["eid"]);
console.log(emp.eid);

let {eid,age,isMarried,sal,dept,skill} = emp;
console.log(eid,age,sal,isMarried,sal,dept,skill);

//JSON -> javascript object notation ( used to data exchange between systems)
//1. it is lightweight text
//2. it is language independent
//3. ?

console.log(emp)
console.log(typeof emp);

// 1. Stringify -> (obj -> String)
console.log('\tJson.Stringify()'); // Used to convert any js object into string;
let emp2 = JSON.stringify(emp);
console.log(emp2);
console.log(typeof emp2);
let arr = [10,20,30,40];
console.log(typeof arr);
let arr2 = JSON.stringify(arr);
console.log(arr2);
console.log(typeof arr2);
console.log(arr2[0]); // wrk like charAt
// 2. Parse -> (String -> obj)
console.log('\tJSON.parse()') // used to convert the string or json data into object;
let emp3 = JSON.parse(emp2);
console.log(emp3);
console.log(typeof emp3);
console.log(emp2);
let arr3 = JSON.parse(arr2);
console.log(arr3);
console.log(typeof arr3);
console.log(arr2);
