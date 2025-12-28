   let obj={
    name:"vedant",
    age:19,
    fun: function(){
        console.log("i m function");
        
    },
    arr:[20,30,40]
   }

    console.log(obj.name);//vedant
   console.log(obj["age"]);//as pn lihu shkto//19
   obj.fun();//i m function
   console.log(obj.arr);// [20, 30, 40]


   obj.std="enginerring"//navin add kel obj madhe
   console.log(obj);
   //{name: 'vedant', age: 19, arr: Array(3), std: 'enginerring', fun: ƒ}
// age: 19
// arr: (3) [20, 30, 40]
// fun: ƒ ()
// name: "vedant"
// std: "enginerring"



let a="key";//hya chya mule pn add ch zalay
obj[a]="item";
console.log(obj);
// {name: 'vedant', age: 19, arr: Array(3), std: 'enginerring', fun: ƒ, …}
// age: 19
// arr: (3) [20, 30, 40]
// fun: ƒ ()
// key: "item"
// name: "vedant"
// std: "enginerring"
   


   //print 
   for(let i in obj)
   {
    console.log(obj[i]);
   }

//print
   for(let i of Object.keys(obj))
   {
    console.log(obj[i]);
    
   }


   