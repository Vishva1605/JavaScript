let arr = [2,1,3,1,4,3,2];
let n = 0;
for(let i=0;i<arr.length;i++){
    n ^= arr[i];
}
console.log("Number : "+n);