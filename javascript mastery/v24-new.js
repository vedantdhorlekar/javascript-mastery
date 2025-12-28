//new

function fun(){
    let fname="ved";
    console.log(this.fname);
    
    
}

console.log(fun());//undefib=ned yetay karan window madhe fun ahe pn fname nhi ahe



//therfore
function fun2()
{
    let fname="ved";
    this.fname=fname;
}
var obj= new fun2();
console.log(obj.fname);//ved

