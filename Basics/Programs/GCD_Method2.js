let findGCDM2 = (a,b) => {
    for(let i = Math.min(a,b);i>0;i--){
        if(a%i===0 && b%i===0){
            return i;
        }
    }
    return 0;
}

let a = 4;
let b = 10;
console.log(`GCD of (${a},${b}) is ${findGCDM2(a,b)}`);