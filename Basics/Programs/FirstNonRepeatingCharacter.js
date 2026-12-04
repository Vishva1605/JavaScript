let s = 'abcdabbebx';
let isFound = false;
for(let i=0;i<s.length;i++){
    if(s.indexOf(s.charAt(i))===s.lastIndexOf(s.charAt(i))){
        console.log(s.charAt(i));
        isFound = true;
        break;
    }
}
if(!isFound){
    console.log("There is No Non-Repeating Characters in a String");
}