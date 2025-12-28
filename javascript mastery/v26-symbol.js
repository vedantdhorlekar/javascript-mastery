 //symbol la use karto karan unique identifier banvta yet

 let sym=Symbol("id");
 console.log(sym);//symbol(id)
 console.log(sym.toString());//Symbol(id)
 console.log(sym.description);//id

 let sym1=Symbol("id");
console.log(sym==sym1);//false karan donhi symbol alag alag unique identifier ahet
//sym ani sym1 ch symbol same "id" asla tri te uniqu ahet mhanun same nhu
 




let id=Symbol("id");
let obj={
    name:"vedant",
    [id]:101,
    age:22
}
//console.log(obj.id);//undefined karan id he symbol ahe mhanun te object ch property nahiye
console.log(obj[id]);//101 karan aplyala symbol ch property access karaychi asel tar square bracket use karaycha

// obj[id]=1;//baherun jar id define karychi asel tr (2nd method)

for(let key in obj){
    console.log(key);
    
}//hya mule fkt name ani age ch print hote ,symbol nhi hot karan ti hidden property aste

 
 