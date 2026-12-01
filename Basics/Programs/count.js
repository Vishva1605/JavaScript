let number = 78543;
let count = 0;
while(number!==0){
    count++;
    number = Math.floor(number/10);
}
console.log(count);
//OR
// console.log(Mat h.floor(Math.log10(number))+1);