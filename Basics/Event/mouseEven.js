//Focused for Mouse Handling
let add = ()=>{
    console.log("I am addition function");
    let a = 10;
    let b = 20;
    console.log(`The addition of ${a} and ${b} is ${a+b}`);
};
let wish = ()=>{
    alert(`Happy New Year`);
};
let greet = (username)=>{
    alert(`Good Morning ${username}`);
};

let bgCol = (color) => {
    document.body.style.backgroundColor = color;
};

let changeShape = ()=>{
    let section = document.querySelector("section");
    console.log(section);
    section.style.borderRadius = "100px";
    section.style.backgroundColor = "black";
}
let changeShape2 = ()=>{
    let section = document.querySelector("section");
    console.log(section);
    section.style.borderRadius = "0px";
    section.style.backgroundColor = "white";
}