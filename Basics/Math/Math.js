// 1. Math.max();
console.log(Math.max(5,1,2,4,8,3));
// 2. Math.min();
console.log(Math.min(5,1,2,4,8,3));
// 3. Math.sqrt();
console.log(Math.sqrt(16));
// 4. Math.abs();
console.log(Math.abs(-16));
// 5. Math.pow();
console.log(Math.pow(2,5));
console.log(Math.pow(5,3));
// 6. Math.floor();
console.log(Math.floor(15.4));
// 7. Math.ceil();
console.log(Math.ceil(17.8));
// 8. Math.round();
console.log(Math.round(14.5)); // 15
console.log(Math.round(16.4)); // 16
// 9. Math.random();
console.log(Math.random());
console.log(Math.floor(Math.random()*10)); // 0 to 9;
console.log(Math.floor(Math.random()*50)); // 0 to 49;
console.log("Generate random number between 20 to 50");
console.log(Math.random()*31+20); // start = 20;end = 50; end-start+1 = 31+start = 31+20;
console.log("Generate 4 Digit OTP");
let OTP = Math.random()*9000+1000; // start = 1000;end = 9999; end-start+1 = 9000+1000;
console.log("OTP = "+OTP);