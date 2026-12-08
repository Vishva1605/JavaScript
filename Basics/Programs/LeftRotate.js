let arr = [10,20,30,40,50];
let move = 1;
//output : [20,30,40,50,10];
function leftMoves(arr,move){
    move = Math.floor(move%arr.length);
    let a = arr.slice(move);
    let b = arr.slice(0,move);
    console.log(a.concat(b));
}
leftMoves(arr,move);