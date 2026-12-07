let s = 'aB#c@De8!';
let result = '';
for(let i=0;i<s.length;i++){
    let ch = s.charAt(i);
    // if(!(ch>='a'&&ch<='z'||ch>='A'&&ch<='Z'||ch>=0&&ch<=9)){
    //     result +=ch;
    // }
    if(ch>='a'&&ch<='z' || ch>='A'&&ch<='Z'){
        result = result.concat(ch);
    }
}
console.log(result);