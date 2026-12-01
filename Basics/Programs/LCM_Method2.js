let findLCMM2 = (a,b) => {
    let n = Math.max(a,b);
    while(true){
        if(n%a===0&&n%b===0){
            return n;
        }
        n++;
    }
};
//Inputs
let a = 11;
let b = 13;
console.log(`GCD of (${a},${b}) is ${findLCMM2(a,b)}`);