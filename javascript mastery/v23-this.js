 //this

//  var obj={
//     fname:"ved",
//     age:20,
//     fun: function(){
//         console.log(fname);
        
//     }
//  }

//  obj.fun()//error yetay pn this lihlya vr janar


  var obj2={
    fname:"ved",
    age:20,
    fun: function(){
        console.log(this.fname);
        
    }
 }

 obj2.fun()//ved ala
//this mhnje ithe oj ahe






//pn ethe this mhnje window ahe
function asch()
{
    console.log(this);
    
}
asch();
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
