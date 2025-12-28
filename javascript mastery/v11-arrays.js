let name=["john","ved", "ana"];
console.log(name);
console.log(name.length);//3

name=["ved",19, true, null]//kahi hi taku shkto array madhe
console.log(name );

name.splice(1,2);//index 1 pasun  chya 2 values delete kara
console.log(name);//['ved','null']

name.splice(0,0,"mee");//0 index pasun 0 values delete kara ani thithe mee add kara
console.log(name);//['mee','ved',null]

let num=[10,20,30,40,50]
console.log(num); //[10,20,30,40,50]

for(let i=0;i<num.length;i++)
    console.log(num[i]);  
//10
//20
//30
//40
//50

//syntax of for each =
// array.forEach(function(currentValue, index, array) {
//   // code to execute
// });

 //syntax of for each with arrow function  =
// array.forEach((item, index, arr) => {
//   // code
// });

num.forEach((val,index,array)=>{
    console.log(val +" "+ index );
    
})
//  10 0
//  20 1
//  30 2
//  40 3
//  50 4

//for la apan dusrya array madhe store karun print nhi karu shkato pn te map ne hou shkta
// let a=num.forEach((val,index,array)=>{
//     return val;
    
// })
// console.log(a); //undefined yetay

 
//map mule dusrya array madhe store karu shkato
 let a=num.map((val,index,array)=>{
    return val;
    
 })
 console.log(a); //(5) [10, 20, 30, 40, 50]

 let num1=[10,30,50];
let num2=[20,40,60];
console.log(num1.concat(num2));//(6) [10, 30, 50, 20, 40, 60]

console.log(num.indexOf(10));//0

console.log(num.reverse());//(5) [50, 40, 30, 20, 10]

console.log(num.sort());//(5) [10, 20, 30, 40, 50]


 num2=[20,40,60,80,90,100,200];
let b=num2.slice(2,5); //2 to 4
console.log(b);//60 80 90


num2=[10,15,20,25,30,35,40]
let c= num2.filter((val,index,array)=>{
    if(val>=10 && val<=25)
        return val;
})
console.log(c);//10 15 20 25

//adhich folder ch bagah he
















