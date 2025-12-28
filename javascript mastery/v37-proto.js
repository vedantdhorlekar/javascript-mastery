//method 1
let obj1={
    fname:"ved"
}

let obj2={
    lastname:"dhorlekar"
}

obj2.__proto__=obj1;  //linking obj1 to obj2
console.log(obj2.fname);//pahile fname obj2 madhe shodel thithe nhi bhetla tr obj1 madhe shodel
//pn he log(obj1.lastname) asel tr undefined dakhvel karan obj1 madhe lastname nahiye karan apan obj1 la 2 madhe tkalay










//method2
let obj3={
    name:"ved"
}

obj4=Object.create(obj3)
console.log(obj4.name);//ved 

//hyat proto use hoto
