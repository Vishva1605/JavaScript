let input = 'Malayalam';
input = input.trim();
//output : maly;

let s = "";
for(let i=0;i<input.length;i++){
    if(!s.toLowerCase().includes(input.toLowerCase().charAt(i))){
        s = s + input.charAt(i);
    }
}
console.log(s);