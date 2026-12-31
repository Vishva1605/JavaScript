console.log("Application Started...");

let input = document.querySelector("input");
console.log(input);

let getNumbers = (number)=>{
    // console.log(number);
    // input.setAttribute("value",number);
    input.value += number;
    console.log(input.value);
};

let getOperator = (operator)=>{
    let ch = input.value.charAt(input.value.length-1);
    if(ch>='0'&&ch<='9'){
        input.value += operator;
        console.log(input.value);
    }else{
        alert("Invalid Operator");
    }
};

let calculate = ()=>{
    console.log("calculating...");
    let exp = input.value;// getting the expression from input tag;
    // console.log(exp);
    if(exp===""){
        alert("Please Enter Some Values");
        return;
    }
    let ch = exp.charAt(exp.length-1);

    if(ch<'0'||ch>'9'){
        alert("Expression cannot end with Operator");
        return;
    }
    // if("+-/*".includes(ch)){
    //     alert("Expression cannot end with Operator");
    //     return;
    // }
    let total = eval(exp); // eval(String) used to evaluate the expression like +,-,/,*;
    console.log(total);
    input.value = total; // writing the answer into the input tag;
};

let clearInput = ()=>{
    console.log("Cleared");
    input.value = "";
    console.log(input.value);
};

let goBack = ()=>{
    console.log("back");
    input.value = input.value.slice(0,-1);
    console.log(input.value);
}

//TIME

let h1 = document.querySelector("#time");
console.log(h1);

let clock = ()=>{
    let d = new Date();
    let time = d.toLocaleTimeString();
    h1.innerText = time;
}
clock();
setInterval(clock,1000);
