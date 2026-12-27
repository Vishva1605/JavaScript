let card = document.querySelector("main");
card.classList.add("card");
console.log(card);

let title = document.querySelector("h1");
title.setAttribute("id","title");
console.log(title);

let time = document.querySelector("h2");
time.setAttribute("id","time");
console.log(time);

let date = document.querySelector("h3");
date.setAttribute("id","date");
console.log(date);



// time.innerHTML = `<h2>${d.toLocaleTimeString()}</h2>`;
// date.innerHTML = `<h3>${d.toLocaleDateString()}</h3>`;

// let timeLoop = ()=>{
//     // time.innerHTML = `<h2>${d.toLocaleTimeString()}</h2>`;
//     // let h2 = document.querySelector("h2");
//     // console.log(h2);
//     let d = new Date();
//     // console.log(d);
//     let dd = d.toLocaleTimeString();
//     console.log(dd);    
//     time.innerText = dd;
// }
// timeLoop();
// setInterval(timeLoop,1000);

let d = function (){
    return new Date();
}
time.innerHTML = `<h2>${d().toLocaleTimeString()}</h2>`;
date.innerHTML = `<h3>${d().toLocaleDateString()}</h3>`;
setInterval(()=>{
    time.innerHTML = `<h2>${d().toLocaleTimeString()}</h2>`;
    date.innerHTML = `<h3>${d().toLocaleDateString()}</h3>`;
},1000);

// let timeLoop1 = ()=>{
//     let d = new Date();
//     // console.log(d);
//     let dd = d.toLocaleDateString();
//     console.log(dd);
//     date.innerText = dd;
// }
// timeLoop1();
// setInterval(timeLoop1,1000);