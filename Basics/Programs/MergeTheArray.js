let a = [10,12,15,19,21];
let b = [13,18,20,28,32,50];
let c = [];
let i= 0;
let j = 0;
while(i<a.length && j<b.length){
    if(a[i]<b[i]){
        c.push(a[i++]);
    }else{
        c.push(b[j++]);
    }
}
while(i<a.length){
    c.push(a[i++]);
}
while(j<b.length){
    c.push(b[j++]);
}
console.log(c);