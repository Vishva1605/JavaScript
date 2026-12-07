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
// 8. concat()
console.log('\t\tconcat');
let firstName = 'rohit';
let lastName = "sharma";
let fullName = firstName.concat(' ',lastName);
console.log(fullName);
// 9. replace()
console.log('\t\treplace');
let msg = 'I am from Chennai, I love Chennai';
console.log(msg.replace('Chennai','Bangalore'));
// 10. replaceAll()
console.log('\t\treplaceAll');
console.log(msg.replaceAll('Chennai',"Bangalore"));
let password = 'java123';
console.log(password.replace('a','#'));
console.log(password.replaceAll('a','#'));
// 11. split()
console.log('\t\tsplit');
let sentence = 'he love javascript';
console.log(sentence.split(""));
console.log(sentence.split(' '));
console.log(sentence.split());
console.log(sentence.split('a'));
// 12. slice()
console.log('\t\tslice');
let str = 'javascript';
console.log(str.slice(0,4));
console.log(str.slice(4));
console.log(str.slice(-6));
console.log(str.slice(-10,-6));
console.log(str.slice(10,10));
// 13. substring();
console.log('\t\tsubstring');
console.log(str.substring(0,4));
console.log(str.substring(4,0));
console.log(str.substring(4));
console.log(str.substring(11));
console.log(str.substring(-10,-6)); //(0,0)
