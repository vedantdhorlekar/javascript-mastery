function name()
{
    console.log("hello");
    
}

name();
name();




function namee(a)
{
    console.log("hello "+a);
    
}

namee("ved");





function add(a,b)
{
    console.log(a+b);
    
}

let p=2;
let q=3;
add(p,q);










let a=4;//global variable

function lo()
{
    let b=3; //local variable
    console.log(b);   
}

lo();
// console.log(b);   //error









//anonomous function (fuction la nav nahi) 
let ved= function()
{
    console.log("hello ved");
    
}
 
ved();



//invoked function
(function(){
    console.log("invoked");
    
}) ();



//arrow   function
let v= (a,b)=>  a+b;
console.log(v(3,4)); //7


let v2 = (a, b) => {
    return a + b;
};
console.log(v2(3, 4)); // Output: 7

