// class
class Emp{
    ename;
    eid;
    sal;
    // A class can have only one constructor
    constructor(ename,eid,sal) {
        this.ename = ename;
        this.eid = eid;
        this.sal = sal;
        console.log("emp created");
    }
}
// object
let e1 = new Emp('venkat',101,60000.00);
console.log(e1);
let e2  = new Emp('scott',102,35000);
console.log(e2);
console.log("--------------------------------------------------------------")
// Inheritence
class Animal{
    color = 'Brown';
    legs = 4;
}
class Dog extends Animal{
    tile = 1;
}
let a = new Animal();
console.log(a);
//
class Parent{
    flat;
    bike;
    constructor(flat,bike) {
        this.flat = flat;
        this.bike = bike;
    }
}
let p = new Parent('3Bhk','RE');
console.log(p);

class Child extends Parent{
    members = 4;
    constructor(flat,bike) {
        super(flat,bike);
    }
}
let parent = new Parent('1bhk','FZ');
console.log(parent);
let c = new Child('2bhk','R15');
console.log(c);
console.log("---------------------------------------------------");
console.log("ForOf Loop");
let arr =[10,20,30,40,50];
for(let ele of arr){
    console.log(ele);
}