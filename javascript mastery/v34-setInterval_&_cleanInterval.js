//pratek set kelelya interval nantr to kam hot rahnar
function fun()
{
    let date=new Date().toLocaleTimeString();
    console.log(date);
    
}

// setInterval(fun,1000); //1 second ne time print hote rahnar





//pn hyala 10 times print kelya nantr to stop karych asel tr
let interval=setInterval(fun,1000); 

setTimeout(()=>{
    clearInterval(interval);
},10000);



