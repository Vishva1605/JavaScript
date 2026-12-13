let arr = [6,-1,3,2,-5,8,-4,10];
// output : [6,3,2,8,10,-1,-5,-4];

let i = 0;
for(let j=0;j<arr.length;j++){
    if(arr[j]>0){
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
    }
}
console.log(arr);