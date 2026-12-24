console.log("JavaScript File Connected"); // to check javascipt is connect or not
let navigation = document.querySelector("nav");
console.log(navigation);

// how to add class attribute
console.log('\n\thow to add "class" attribute');
console.log(navigation.classList); // return DOMTokenList
navigation.classList.add("navbar","aki");

// how to remove class attribute
console.log('\n\thow to remove class attribute');
navigation.classList.remove("aki","navbar");

// how to set Id Attribute from JS
console.log("how to set Id Attribute from JS");
let headerOne = document.querySelector("h1");
console.log(headerOne);
headerOne.setAttribute("id","header"); // using setAttribute we can set any attribute

// how to remove Id Attribute from JS
console.log("how to remove Id Attribute from JS");
headerOne.removeAttribute("id"); // we just specify the attribute name

// how to set hred Attribute from JS
console.log("\n\thow to set hred Attribute from JS");
let anchor = document.querySelector("a");
console.log(anchor);
anchor.setAttribute("href","https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2F");

// how to set src Attribute from JS
console.log("\n\thow to set src Attribute from JS");
let image = document.querySelector("img");
console.log(image);
image.setAttribute("src","https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=");

// how to target and style unique tags (body,html,head,title);
document.body.style.backgroundColor = "lightpink";
document.body.style.color = "white";

// how to create element from JS;
console.log('\n\thow to create element from JS');
let button = document.createElement("button");
console.log(button);
button.innerText = "Login";
button.style.backgroundColor = "red";
button.style.padding = "20px";

let section = document.querySelector("section");
// section.append(button); // append() -> to add element at last;
// section.prepend(button); // prepend() -> to add element at first;
// section.before(button); // before() -> to add element before section tag
// section.after(button); // after() -> to add element after section tag


// // create a circle and place javascript text at center of circle
// let circle = document.createElement("div");
// console.log(circle);
// circle.style.border = "2px solid black";
// circle.style.borderRadius = "50%";
// circle.style.height = "150px";
// circle.style.width = "150px"
// circle.style.display = "flex";
// circle.style.justifyContent = "center";
// circle.style.alignItems = "center";
// section.after(circle);
// let header2 = document.createElement("h2");
// console.log(header2);
// header2.innerText = "JavaScript";
// circle.append(header2);


let circle = document.createElement("div");
console.log(circle);
circle.style.border = "2px solid black";
circle.style.borderRadius = "50%";
circle.style.height = "150px";
circle.style.width = "150px"
circle.innerHTML = "<h2 id='heading'>Javascript</h2>";
// let heading = document.querySelector("#heading"); thappu varuthu
// console.log(heading);
// heading.style.textAlign = "center";
section.after(circle);
