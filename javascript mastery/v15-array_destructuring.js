let arr1=["ved","vedant"]


//ganda method
let item1=arr1[0]
let item2=arr1[1]
console.log(item1);//ved
console.log(item2);//vedant



//accha method
let[item3,item4]=arr1;
console.log(item3);//ved
console.log(item4);//vedant



let arr2=["vedant","dilip","dhorlekar","deepali"]
let[item01,item02,...item03]=arr2
console.log(item01);//vedant
console.log(item02);//dilip
console.log(item03);//['dhorlekar', 'deepali']


