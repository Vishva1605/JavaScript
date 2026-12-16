console.log('\t\tArrays of Objects');
let players = [
    {
    name:'virat',
    age:18,
    team:'RCB',
    },
    {
    name:'dhoni',
        age:7,
        team:'CSK',
    },
    {
        name:'rohit',
        age:45,
        team:'Mumbai Indians',
    },
    {
        name:'gill',
        age:8,
        team:'GT',
    }];
console.log(players.length);
console.log("---------------------------------------------------------------------")
console.log(players);

//Traverse in ArraysOfObj;
players.map((ele)=>{
   // console.log(ele);
    console.log('Name : ',ele.name+" || Age : ",ele["age"],` || Team : `.concat(ele.team));
});
console.log("-------------------------------------------------------------------------------")
const employees = [
    { id: 1, name: "Arun", age: 25, department: "IT", salary: 12000 },
    { id: 2, name: "Priya", age: 28, department: "HR", salary: 8000 },
    { id: 3, name: "Kumar", age: 32, department: "IT", salary: 15000 },
    { id: 4, name: "Divya", age: 24, department: "Sales", salary: 10000 },
    { id: 5, name: "Ravi", age: 30, department: "HR", salary: 18000 },
    { id: 6, name: "Sneha", age: 27, department: "IT", salary: 9000 },
    { id: 7, name: "Vijay", age: 35, department: "Sales", salary: 22000 },
    { id: 8, name: "Meena", age: 29, department: "IT", salary: 14000 },
    { id: 9, name: "Ajay", age: 23, department: "HR", salary: 7000 },
    { id: 10, name: "Anitha", age: 31, department: "Sales", salary: 16000 }
];

console.log("\n\t1. Employee Who's Sal is Greater than 10,000\n");
let list = employees.filter(ele=>ele.salary>10000);
console.log(list);
console.log("\n\t2. Employee Who's Belong to IT Department\n");
list = employees.filter(ele=>ele.department==="IT");
console.log(list);
console.log("\n\t3. Find Employee's whose Age is Between 25 and 30 and working in HR dept\n");
list = employees.filter(ele=>(ele.age>=25&&ele.age<=30) && ele.department==="HR");
console.log(list);
console.log("\n\t4. Total sal of All Employees\n");
list = employees.reduce((acc,ele)=>acc+ele.salary,0); // accumulator have to assign
console.log("Total Salary : ",list);
console.log("\n\t5. The Average Salary of Employees who r working in sales dept");
list = employees.filter(ele=>ele.department==="Sales");
list = list.reduce((acc,ele)=>acc+ele.salary,0)/list.length;
console.log(list);
console.log("\n\t6. How many employees work in IT dept");
list = employees.filter(ele=>ele.department==="IT").length;
console.log(list);
console.log("\n\t7. Total Salary of IT Dept");
list = employees.filter(ele=>ele.department==="IT").reduce((acc,ele)=>acc+ele.salary,0);
console.log("Total Sal of IT Dept = Rs."+list);
console.log("\n\t8. Calculate Total salary of HR department");
list = employees.filter(ele=>ele.department==="HR").reduce((acc,ele)=>acc+ele.salary,0);
console.log("Total Sal of HR Dept = Rs."+list);
console.log("\n\t9. Sort employees by sal in DESC order");
list = employees.sort((a,b)=>b.salary-a.salary);
console.log(list);