class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    greet(){
        console.log(`hello ${this.name}`);
        
    }
}

let user=new Person("ved",20)
user.greet();
console.log(user);








console.log("");
class User{
    constructor(name){
        this.name=name;
    }
    sayHi(){
        console.log("hello "+ this.name);
        
    }
}

let user1= new User("ved")
user1.sayHi();

let user2= new User("vedant")
user2.sayHi();

let user3= new User("vedshri")
user3.sayHi();






