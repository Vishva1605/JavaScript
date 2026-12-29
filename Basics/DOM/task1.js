let subjects = ['HTML','CSS','JS','REACT','NODE'];
console.log(subjects);
let ol = document.querySelector('ol');
console.log(ol);
subjects.map((ele)=>{
    let li = document.createElement("li"); // <li></li>;
    // ol.append(li);
    // li.innerHTML = ele;
    console.log(li);
    li.innerText = ele;
    ol.append(li); 
});

//copy
let students = [
    {
        sname: "Pavithra",
        sid: 101,
        phno: 9876543210,
        gender: "Female"
    },
    {
        sname: "Arun",
        sid: 102,
        phno: 9876543211,
        gender: "Male"
    },
    {
        sname: "Priya",
        sid: 103,
        phno: 9876543212,
        gender: "Female"
    },
    {
        sname: "Karthik",
        sid: 104,
        phno: 9876543213,
        gender: "Male"
    },
    {
        sname: "Divya",
        sid: 105,
        phno: 9876543214,
        gender: "Female"
    }
];
console.log(students);

let main = document.querySelector("main");
console.log(main);
main.classList.add("main");

students.map((ele)=>{
    let div = document.createElement("div");
    console.log(div);
    div.classList.add("div");
    div.innerHTML = `<h1>${ele.sname}</h1>
                    <h2>${ele.sid}</h2>
                    <h3>${ele.phno}</h3>
                    <h4>${ele.gender}</h4>`;
    main.append(div);
});
