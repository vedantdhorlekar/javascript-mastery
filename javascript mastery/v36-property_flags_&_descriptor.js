 let emp={};
 emp.name="ved"

 console.log(Object.getOwnPropertyDescriptor(emp,"name"));
    // {value: 'ved', writable: true, enumerable: true, configurable: true}


Object.defineProperty(emp,"age",
    {
        value:22,
        writable:false,
        configurable:false,
        enumerable:false
    }
)


emp.age=23;//apan writeable false kela ahe mhnun he change nhi honar
delete emp.age;//configurable false mhnun he delete pn nhi honar(keys & attributes dlete nhi honar)
for(let k in emp){
    console.log(k);//name ch disty age disat nhi ahe enumerable false mhnun
    
} 
console.log(Object.getOwnPropertyDescriptor(emp,"age"));
 