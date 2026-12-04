
let calculator = (fun) =>{
    console.log(fun());
}
let add = () => {
    console.log("I am add function")
}
calculator(add);
let sub = () => {
    console.log("I am sub function");
    return 5-3;
}
calculator(sub);

calculator(()=>{console.log("I am mul function"); return 3*3});
calculator(()=>{console.log("I am div function")});

