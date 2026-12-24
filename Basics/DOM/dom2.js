
//3. Document.QuerySelector
console.log('\t\tQuery Selector');


console.log('\tQuery Selector for TagName');
let navigation = document.querySelector("nav");
console.log(navigation); // it prints the nav tag not return html collection

navigation.style.backgroundColor = "pink";

console.log('\n\tQuery Selector For Id');
let heading = document.querySelector("#heading");
console.log(heading);

heading.style.textAlign = "center";

console.log('\n\tQuery Selector for Class');
let button = document.querySelector(".login");
console.log(button);

button.style.backgroundColor = "red";

// let list = document.querySelector("li");
// console.log(list);

// list.style.backgroundColor = "orange";
console.log('\n\tQuery Selector for All'); // it returns Nodelist instead of HTML Collection so it supports Higher Order Array Function
let list = document.querySelectorAll("li");
console.log(list);
list.forEach((ele) => {
    ele.style.backgroundColor = "orange";
    ele.style.fontSize = "20px"; 
});


// let card = document.querySelectorAll(".card");
// console.log(card);
let card = document.getElementsByClassName("card");
console.log(card);
console.log(card[0]);

// Inner HTML and Inner Text
console.log(card[0].innerHTML); // prints with tag
console.log(card[1].innerHTML);

console.log(card[0].innerText); // prints without tag

console.log(card.innerHTML); // undefined
console.log(card.innerText); // undefined // both not works only specific index

// card[2].innerText = `<h3>I am card 3</h3>
//                     <button>Start</button>
//                     <b>who r u</b>`;
card[2].innerHTML = `<h3>I am card 3</h3>
                    <button>Start</button>
                    <b>who r u</b>`;
list[2].innerText = 'service';

card[3].innerHTML = `<p>I am paragraph</p>
                    <h3>I am card</h3>`;
card[3].innerHTML = `<button>click button</button>`