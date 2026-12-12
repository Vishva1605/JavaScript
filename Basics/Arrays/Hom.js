// Higher Order Array Methods
// 1. Map : used to traverse the array and map is the higher order array method; it will accept 1 callback function and three parameters (element,index,array) ad return type is array
console.log('\t\tMap');
let arr = [10,20,30,40,50];
console.log("\tMap Method for Traversing Array");
arr.map((ele,index,arr)=>{
    console.log(ele,index,arr);
});
let m1 = arr.map(ele=> ele+5);
console.log(m1);

let users = [`miller`,'john','danny','lake','dravid'];
// let container = users.map((ele,index)=>{
//     if(index%2===0){
//         return ele.toUpperCase();
//     }else{
//         return ele.toLowerCase();
//     }
// });
let container = users.map((ele,index)=>{
    if(index%2==0){
        return ele;
    }
}); // to overcome undefined
console.log(container);

// 2. Filter : used to filter the array and also used to traverse the array and also accepts three parameters same as map;
console.log('\t\tfilter');
let prices = [1200,350,600,3210,2300,800];
// let filterPrices = prices.filter((ele)=>{
//     return ele>1000;
// });
let filterPrices = prices.filter(ele=>ele!==600);
console.log(filterPrices);

// 3. find : used to traverse the array and also used to find the element and return type is element.
console.log('\t\tfind');
let eid = [101,109,207,704,704,803];
let a = eid.find((ele)=>{
    return ele===704;
});
let b = eid.map(ele=>ele===704)
let c = eid.filter(ele=>ele===704);
// understand differance;
console.log(a);
console.log(b);
console.log(c);
// 4. forEach : only used to traverse the array and didn't return anything.
let arr2 = [9,1,8,2,7,3];
arr2.forEach((ele,index,arr2)=>{
    console.log(index,ele,arr2);
});