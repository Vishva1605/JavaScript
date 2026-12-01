function printPrimeNumbers(from,to){
    if(from<2){
        console.log("Prime Numbers cannot be Less than 2");
        return;
    }
    for(let i=from;i<=to;i++){
        if(isPrime(i)){
            console.log(i);
        }
    }
}
function isPrime(n){
    for(let i=2;i<=Math.floor(Math.sqrt(n));i++){
        if(n%i===0){
            return false;
        }
    }
    return true;
}

printPrimeNumbers(2,10);