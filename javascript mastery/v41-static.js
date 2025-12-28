 class Animal{
    constructor(name)
    {
        this.name=name;
    }
    speak(){
        console.log(`${this.name} makes a noice`);
        
    }
    static sing(name){
        console.log(`${name} singas tunuk tunuk `);
        
    }
 }


//static lavlya mule to function fkt to eka ch class use kru shkto juat te define ahe
Animal.sing("doggy");

 let d= new Dog("blacky");
 d.sing();//hyala error yeil karan static method la object ne call krta yet nahi