let findLCMM1 = (a,b) => {
    //[lcm = a*b/gcd(a,b)]
    let ab = a*b;
    while(b!==0){
        let temp = a;
        a = b;
        b = Math.floor(temp%b);
    }
    return Math.floor(ab/a);
}

let a = 11;
let b = 13;
console.log(`LCM of (${a},${b}) is ${findLCMM1(a,b)}`);