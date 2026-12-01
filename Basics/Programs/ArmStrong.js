let n = 153;
if(armStrong(n)){
    console.log(`The Given Number ${n} is ArmStrong`);
}else{
    console.log(`The Given Number ${n} is Not ArmStrong`);
}
function armStrong(n){
    let length = Math.floor(Math.log10(n)+1);
    let copy = n;
    let total = 0;
    while(copy!==0){
        // total = total+Math.pow(copy%10,length);
        let pow = (copy%10)**length;
        total = total+pow;
        copy = Math.floor(copy/10);
    }
    return n===total;
}