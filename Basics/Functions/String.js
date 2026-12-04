let s1 = 'Hello';
let s2 = 'Hai';
let s3 = 'How are you';

// length property (variable);
console.log(s1.length);
console.log(s2.length);
console.log(s3.length);
// 1. toUpperCase();
console.log(s1);
console.log(s1.toUpperCase());
// 2. toLowerCase();
console.log(s2);
console.log(s2.toLowerCase());
// 3. charAt();
console.log(s3);
console.log(s3.charAt(4));
// 4. trim();
let ename = ` ramesh   `;
console.log(ename);
console.log(ename.length);
ename = ename.trim();
console.log(ename);
console.log(ename.length);
// 5. include(); like String.contains() in java
let include = '  ramesh ';
console.log(include.includes(ename));
console.log(ename.includes(include));
console.log(ename.includes('Suresh'));
// 6. indexOf();
let state = `Tamil Nadu`;
console.log(state.indexOf('u'));
console.log(state.indexOf('a'));
console.log(state.indexOf('z'));
// 7. lastIndexOf()
console.log(state.lastIndexOf('a'));
console.log(state.lastIndexOf('u'));