//1. How to target Element

console.log("Targeting Element By ID");
let topic = document.getElementById('topic');
console.log(topic);

console.log("\n\tTargeting Element By Tag Name");
let paragraph = document.getElementsByTagName('p');
console.log(paragraph);
// console.log(paragraph[0]);
// for(let p of paragraph){
//     console.log(p);
// } working


// paragraph.array.forEach(element => {console.log(element);}); not working
let navigation = document.getElementsByTagName("nav");
console.log(navigation);

console.log('\n\tTargeting Element by Class Name');
let cards = document.getElementsByClassName("card");
console.log(cards);
let button = document.getElementsByClassName("login");
console.log(button);

//2. How  to apply css 
// todo: element.style.cssProperty = "value";

console.log('\t\tApplying CSS');
topic.style.textAlign = "center";
topic.style.color = "red";
topic.style.textTransform = "uppercase";
topic.style.letterSpacing = "3px";

paragraph[0].style.backgroundColor = "blue";
paragraph[1].style.backgroundColor = "yellow";
paragraph[2].style.backgroundColor = "green";

navigation[0].style.backgroundColor = "violet";

cards[0].style.height = "200px";
cards[0].style.width = "300px";
cards[0].style.backgroundColor = "violet";

button[0].style.padding = "5px 15px";
button[0].style.borderRadius = "9px";
console.log(button[0]);

