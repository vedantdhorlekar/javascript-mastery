let result= "ved" + 3; // string + num
console.log(result);//3ved
console.log(typeof result); //string

 result="ved" +null; //string + null
console.log(result);//vednull
console.log(typeof result); //string

 result= "ved" +undefined; //string + undefined
console.log(result);//vedundefined
console.log(typeof result); //string

 result= "ved" + true; //string  + boolean
console.log(result);//vedtrue
console.log(typeof result); //string

 result= "ved" + "dhorlekar"; //string + string
console.log(result);//veddhorlekar
console.log(typeof result); //string






result= "3" - 2;
console.log(result);//1
console.log(typeof result); //number

result= "3" - "hello";
console.log(result);//NaN ( not a number)
console.log(typeof result); //number

result= "3" - true; //true =1
console.log(result);//2
console.log(typeof result); //number

result= "3" - null;
console.log(result);//3
console.log(typeof result); //number





//soluton (explicit)
result= "3";
result=Number(result);
console.log(result);//3
console.log(typeof result); //number //string asun no ala

result= null;
result=Number(result);
console.log(result);//0
console.log(typeof result); //number

result= null;
result=String(result);
console.log(result);//null
console.log(typeof result); //string

result= true;
result=String(result);
console.log(result);//true
console.log(typeof result); //string

result= 20.20;
result=parseInt(result);//ektr +ve nhi tr -ve pn point madhe nhi yenar
console.log(result);//20
console.log(typeof result); //number

result= -20.20;
result=parseInt(result);//ektr +ve nhi tr -ve pn point madhe nhi yenar
console.log(result);//-20
console.log(typeof result); //number

result= 20.20;
result=parseFloat(result);
console.log(result);//20.2
console.log(typeof result); //number

//hech explicit vapraych project banvtana





