function fun(age){
    console.log(this.name,age);
    
}

var obj1={
    name:"vedant"
}

var obj2={
    name:"ved"
}
//call mule eka ch function sarv object ch context set karayla use karto
fun.call(obj1,12);//vedant 12
fun.call(obj2,15);//ved 15




//apply use kel tr function sarv object ch context set karayla use karto pan arguments array madhe dene lagte
fun.apply(obj1,[18]);//vedant 18
fun.apply(obj2,[20]);//ved 20

//bind mule eka ch function sarv object ch context set karayla use karto pan he function return karto
var bindedFun1=fun.bind(obj1,[22]);
console.log(bindedFun1);
console.log(typeof bindedFun1);//function 



