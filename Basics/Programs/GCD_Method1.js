let findGCDM1 = (a,b) => {
    while(b!==0){
        let temp = a;
        a = b;
        b = Math.floor(temp%b);
    }
    return a;
}

let a = 9;
let b = 12;
console.log(`GCD of (${a},${b}) is ${findGCDM1(a,b)}`);