//  1.for in loop
console.log('\t\tfor in loop (String) ');
let str = "hello";
for(let s in str){
    console.log(s,str[s]);
}
console.log('\t\tfor in loop (array) ');
let arr = [10,20,30,40,50];
for(let a in arr){
    console.log(a,arr[a]);
}
console.log('\t\tfor in loop (object) ');
let laptop = {
    brand : 'acer',
    color : 'black',
    price : 70000,
    ram : '16gb',
}
for(let key in laptop){
    console.log(key,':',laptop[key]); // here laptop.key doesn't work
}

// 2. for of loop
console.log('\t\tfor of loop (String)');
for(let s of str){
    console.log(s);
}
console.log('\t\tfor of loop (array)');
for(let a of arr){
    console.log(a);
}
console.log('\t\tfor of loop (object)');
// for(let o of laptop){ // Here for of loop doesn't applicable for Object traversing
//     console.log(o);
// }