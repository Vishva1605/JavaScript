// Arrays
console.log('\t\tArrays In JavaScript');
// How to declare Arrays
let array = ["hi",10,true];
console.log(array[0]);
console.log(array[1]);
console.log(array[2]);
console.log(array[3]);
console.log(array);
array[3] = 1234567890n;
array[2] = false;
console.log(array);
array[9] = 'hello'
console.log(array);
let b = array;
console.log(b);
// Methods of Array
// 1. push() : used to add element at last
console.log('\t\tpush');
let names = ['john','ramesh','suresh'];
names.push('dolu');
console.log(names);
// 2. pop () : used to remove element from last.
console.log('\t\tpop')
let ages = [97,65,16];
console.log(ages.pop());
console.log(ages);
// 3. unShift () : used to add element at first
console.log('\t\tunshift');
let sal = [10000.00,20000.00,30000.00];
sal.unshift(5000.00);
console.log(sal);
// 4. shift () : used to remove element from first
console.log('\t\tshift');
let eid = [101,103,105,107];
console.log(eid.shift());
console.log(eid);
// 5. indexOf() : used to get index of the element
console.log('\t\tindexOf');
let arr = [10,20,5,10,20];
console.log(arr.indexOf(5));
console.log(arr.indexOf(5));
// 6. lastIndexOf : used to get last index of the element
console.log('\t\tlastIndexOf');
console.log(arr.lastIndexOf(5));
console.log(arr.lastIndexOf(20));
// 7. includes : used to check elements present or not
console.log('\t\tincludes');
console.log(arr.includes(50));
console.log(arr.includes(5));
// 8. concat : used to concat two or more arrays
console.log('\t\tconcat');
let frontend = ['html','css','js','react'];
let backend = ['node','express','mongoDb'];
let fullstack = frontend.concat(backend,backend);
console.log(fullstack);
// 9. slice : used to extract a part of array
console.log('\t\tslice');
let z = [8,10,20,30,40,50];
console.log(z.slice(2,5));
console.log(z);
// 10. splice : used to remove a delete the array element and modifies the original array and also add element
console.log('\t\tsplice');
console.log(z.splice(1,3));
console.log(z);
let y = [10,20,30,40,50,60,70];
console.log(y.splice(1,0,100));
console.log(y);
let x = [10,20,30,40,50,60,70];
console.log(x.splice(2,0,25));
console.log(x);
// 11. reverse : used to reverse the array;
console.log('\t\treverse');
let laptop = ["Hp","Acer","Dell","Samsung"];
console.log(laptop);
console.log(laptop.reverse());
// 12. join : used to convert array to string
console.log('\t\tjoin');
let a = ['r','a','m','e','s','h'];
console.log(a);
console.log(a.join());
console.log(a.join(""));
console.log(a.join("$"));
console.log(a);
// 13. flat : used to
console.log('\t\tflat')
let nestedarr = [1,2,3,[4,5,6,[7,8,9,[10,11,12]]]];
console.log(nestedarr);
console.log(nestedarr.flat(Infinity));
console.log(nestedarr.flat(0));