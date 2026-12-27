console.log('\t\t\tDate object in js');
let d = new Date(); // gives today date;
console.log(typeof d);
console.log(d);

// METHODS IN OBJECT
console.log("\t\tMETHODS IN OBJECT");

//1. getHours()
console.log("\tgetHours()");
let hour = d.getHours(); // gives current hour
console.log("current hour is : "+hour);

//2. getMinutes();
console.log("\tgetMinutes()");
let minutes = d.getMinutes(); // gives current minutes
console.log("current minutes is : "+minutes);

//3. getSeconds();
console.log("\tgetSeconds()");
let seconds = d.getSeconds(); // gives current seconds
console.log("current seconds is : "+seconds);

//4. getMilliseconds();
console.log("\tgetMilliseconds()");
let milliSeconds = d.getMilliseconds(); // gives current milliseconds
console.log(milliSeconds);

//5. getFullYear();
console.log("\tgetFullYear()");
let fullYear = d.getFullYear(); // gives current year
console.log(fullYear);

//6. getDate();
console.log("\tgetDate()");
let date = d.getDate(); // gives current date;
console.log(date);

//7. getMonth();
console.log("\tgetMonth()");
let month = d.getMonth(); // gives current month in number from 0-11;
console.log(month);

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
console.log(months[month]);

//8. getDay();
console.log("\tgetDay()");
let day = d.getDay(); // gives current day in number from 0-6;
console.log(day);
const days = ["Sunday","Monday","Tuesday","Wednesday","Thrusday","Friday","Saturday"];
console.log(days[day]);

//9. toLocaleTimeString();
console.log("\ttoLocaleTimeString()");
let localTime = d.toLocaleTimeString(); // gives time in format hh:mm:ss AM or PM;
console.log(localTime); 

//10. toLocaleDateString();
console.log("\ttoLocaleDateString()");
let localDate = d.toLocaleDateString(); // gives date in format mm:dd:yyyy
console.log(localDate);

//11. toLocalString();
console.log("\ttoLocaleString()");
let localString = d.toLocaleString(); // format mm:dd:yyy, hh:mm:ss AM or PM
console.log(localString);

