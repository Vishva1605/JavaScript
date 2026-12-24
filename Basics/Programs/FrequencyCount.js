let str = "hello";
let freq={} // object creation

// due to type coresion problem we go for object;
for(let i = 0; i < str.length;i++){
    let ch = str.charAt(i);
    if(freq[ch]){
        freq[ch] += 1;
    }else{
        freq[ch] = 1;
    }
}
console.log(freq);


// {
//     h : 1;
//     e : 1;
//     l : 2;
//     o : 1;
// }