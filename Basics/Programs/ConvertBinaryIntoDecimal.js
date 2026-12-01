let findDecimal = function (binary) {
    let decimal = 0;
    let pow = 1;
    while (binary>0){
        decimal += Math.floor(binary%10)*pow;
        Math.floor(binary/=10);
        pow *= 2;
    }
    return decimal;
}
let binary = 1001;
console.log(`Decimal of ${binary} = ${findDecimal(binary)}`);