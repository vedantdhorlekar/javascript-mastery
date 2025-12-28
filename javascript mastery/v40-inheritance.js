 class Animal{
    constructor(name)
    {
        this.name=name;
    }
    speak(){
        console.log(`${this.name} makes a noice`);
        
    }
 }

 class Dog extends Animal{
    constructor(name){
        super(name);
    }
 }

 let d= new Dog("blacky")
 d.speak();