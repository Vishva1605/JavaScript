let arr = [2,0,1,5,0,7,0,9];

let i = 0;
for(let j=0;j<arr.length;j++){
    if(arr[j]!==0){
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
    }
}
console.log(arr);