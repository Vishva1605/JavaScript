// Creating Objects Using Literals
// How to create object in js ?

let student = {
    //key:value
  sname:'rahul',
    sid: 101,
    isGood: true,
    skill:['sql','java','webtech']
}
console.log(student);
console.log('\t\tRead or Access');
// how to access object value (key & value pair)
// todo: objectName.keyName; or
// todo: objectName["keyName"];
console.log(student.sname);
console.log(student.sid);
console.log(student.skill);
console.log(student.skill[2]);

console.log(student["sid"]);
console.log(student["skill"]);
// how to change the value ?
console.log('\t\tUpdate');
student.sid = 102;
console.log(student.sid);
student.isGood = false;
console.log(student.isGood);
console.log(student);
//how to add new element ?
console.log('\t\t Add Keys');
student.phoneNo = 9384998301;
console.log(student);
// how to Delete Properties ?
console.log('\t\tDelete');
delete student.isGood;
console.log(student);
console.log("----------------------------------------------");
let emp = {
    ename:'ramesh',
    empId:2216171,
    phone:6380651173,
    skill:['frontend','backend','apitesting'],
    address : {
        place:'Bangalore',
        pin:60036
    },
    work:function(){
        console.log("he works from 9 am to 6 pm");
    }
}
console.log(emp);
emp.work();
console.log(emp.address);
console.log(emp.address.place);
console.log(emp.empId,emp.ename,emp.phone,emp.skill,emp.address);

delete emp.empId;
emp.e_id = 1001;
console.log(emp);

//Objects Methods
console.log('\t\tObject Methods');
//1. Object Keys
console.log("\tObject keys");
console.log(Object.keys(emp));
//2. Object Values
console.log('\tObject values');
console.log(Object.values(emp));
//3. Object Entries
console.log('\t\tObject entries');
console.log(Object.entries(emp));
//4. Object Freeze
console.log('\t\tObject freeze');
console.log("\tBefore Freeze");
let laptop = {
    brand:'hp',
    price:60000
}
console.log(laptop);
Object.freeze(laptop);
console.log("\tAfter Freeze");
laptop.brand = 'Dell'; // we cannot be able to modify;
laptop.color = 'black'; // we cannot be able to add;
delete laptop.price; // we cannot be able to delete;
console.log(laptop);

// 5. Object isFrozen
console.log('\tObject isFrozen');
console.log(Object.isFrozen(laptop));
console.log(Object.isFrozen(emp));

// 6. Object seal
console.log('\tObject Seal');
let mobile = {
    brand : "motorola",
    color : "blue",
    price : 22000
}
console.log(mobile);
console.log("\t\tAfter Seal");
Object.seal(mobile);
mobile.color = 'gray'; // only modification is allowed in seal
delete mobile.price; // cannot be able to delete or add
mobile.ram = 8;
console.log(mobile);
// 7. Object isSealed
console.log('\t\tObject isSealed');
console.log(Object.isSealed(mobile));
console.log(Object.isSealed(laptop));
console.log(Object.isSealed(emp));
// 8. Object assign
console.log('\t\tObject Assign');
let user = {
    uname:'smith',
    uid:101,
}
let address = {
    city:'Bangalore',
    pin:608601,
}
let jobDetails = {
    roll:'Developer',
    company:'ABC',
    location:'Madurai',
}
// let userDetail = Object.assign(user,address,jobDetails); // Object.assign(initiate,combineObject....,..,);
let userDetail = Object.assign({},user,address,jobDetails);
console.log(userDetail);
console.log(user);
console.log(address);
console.log(jobDetails);
// 9. Has Own Property; it accepts only one parameter
console.log('\t\thasOwnProperty');
console.log(user.hasOwnProperty("uname"));
console.log(user.hasOwnProperty("phone"));
console.log(user.hasOwnProperty("uname","uid")); //checks only 0th index
console.log(user.hasOwnProperty("phone","uname")); //checks only 0th index
