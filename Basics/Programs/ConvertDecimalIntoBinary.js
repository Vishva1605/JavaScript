let findBinary = function (decimal) {
    let binary = "";
    while(decimal>0){
        // if(Math.floor(decimal%2===0)){
        //     binary = binary.concat("0");
        // }else{
        //     binary = binary.concat("1");
        // }
        binary += Math.floor(decimal%2===0) ? "0" : "1";
        decimal = Math.floor(decimal/2);
    }
    return binary;
}
let decimal = 5;
console.log(`Binary of ${decimal} = ${findBinary(decimal)}`);

