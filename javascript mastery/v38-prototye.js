//hyat prototype use hoto
//ved noy
function Person(name,age){
    this.name=name;
    this.age=age;
}

Person.prototype.greet=function(){
    console.log(`hello ${this.name}`);
    
}

let user=new Person("ved",20)
user.greet()
console.log(user);
