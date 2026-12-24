let interval = setInterval(()=>{
    console.log("Ramesh");
},1000);
setTimeout(()=>{
    clearInterval(interval);
    console.log("Interval Stopped");
},6000);
// clearInterval(interval);