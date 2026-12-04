let s = 'abcdeugieu';
s = s.toLowerCase();
// function findCount(s) {
//     let count = 0;
//     for(let i = 0;i<s.length;i++){
//         let ch = s.charAt(i);
//         if(ch==='a'||ch==='e'||ch==='i'||ch==='o'||ch==='u'){
//             count++;
//         }
//     }
//     console.log("Vowels Count : "+count);
// }
let vowels = `aeiou`;
function findCount(s){
    let count = 0;
    for(let i=0;i<s.length;i++){
        if(vowels.includes(s.charAt(i))){
            count++;
        }
    }
    console.log("Vowels Count : "+count);
}
findCount(s);