let employees = [
    {eid:101, ename:"Arun", dept:"HR", sal:25000, gender:"Male"},
    {eid:102, ename:"Priya", dept:"IT", sal:35000, gender:"Female"},
    {eid:103, ename:"Karthik", dept:"Sales", sal:30000, gender:"Male"},
    {eid:104, ename:"Divya", dept:"HR", sal:28000, gender:"Female"},
    {eid:105, ename:"Ravi", dept:"IT", sal:45000, gender:"Male"},
    {eid:106, ename:"Sneha", dept:"Finance", sal:40000, gender:"Female"},
    {eid:107, ename:"Vijay", dept:"Sales", sal:32000, gender:"Male"},
    {eid:108, ename:"Pavithra", dept:"IT", sal:38000, gender:"Female"},
    {eid:109, ename:"Ajay", dept:"Finance", sal:42000, gender:"Male"},
    {eid:110, ename:"Nithya", dept:"HR", sal:27000, gender:"Female"},
    {eid:111, ename:"Suresh", dept:"IT", sal:50000, gender:"Male"},
    {eid:112, ename:"Keerthi", dept:"Sales", sal:33000, gender:"Female"},
    {eid:113, ename:"Manoj", dept:"Finance", sal:46000, gender:"Male"},
    {eid:114, ename:"Swathi", dept:"HR", sal:29000, gender:"Female"},
    {eid:115, ename:"Dinesh", dept:"IT", sal:55000, gender:"Male"},
    {eid:116, ename:"Harini", dept:"Sales", sal:36000, gender:"Female"},
    {eid:117, ename:"Prakash", dept:"Finance", sal:48000, gender:"Male"},
    {eid:118, ename:"Meena", dept:"HR", sal:31000, gender:"Female"},
    {eid:119, ename:"Gokul", dept:"IT", sal:52000, gender:"Male"},
    {eid:120, ename:"Anu", dept:"Sales", sal:34000, gender:"Female"}
];
console.log(employees);

let tbody = document.querySelector("tbody");
console.log(tbody);

employees.map((ele)=>{
    let tr = document.createElement("tr");
    console.log(tr);
    // tr.innerHTML = `<td>${ele.eid}</td>
    //                 <td>${ele.ename}</td>
    //                 <td>${ele.sal}</td>
    //                 <td>${ele.dept}</td>
    //                 <td>${ele.gender}</td>`;
    // tbody.append(tr);
    
    for(let o in ele){
        let td = document.createElement("td");
        console.log(td);
        td.innerText = ele[o];
        tr.append(td);
    }
    tbody.append(tr);
});



// let emp = {eid:1};

// for(let i in emp){
//     console.log(i,emp[i]);
// }
