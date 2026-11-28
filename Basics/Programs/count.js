let number = 78543;
let count = 0;
while(number!==0){
    count++;
    number = Math.floor(number/10);
}
console.log(count);
//OR
// console.log(Math.floor(Math.log10(number))+1);