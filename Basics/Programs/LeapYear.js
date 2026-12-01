let year = 2026;
if(year%100===0){
    console.log("Century Year");
    if(year%400===0){
        console.log("Leap Year");
    }else{
        console.log("Not a Leap Year");
    }
}else{
    if(year%4===0){
        console.log("Leap Year");
    }else{
        console.log("Not a Leap Year");
    }
}