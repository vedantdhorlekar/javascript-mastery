//array
const arr=[10,20,30,40,50,20];
console.log(arr);
// [10, 20, 30, 40, 50, 20]
//array madhe double same values yeu shktat 


//set
//set madhe double same values yeu shkat nhit
const s= new Set([10,20,30,40,50,20]);
console.log(s);
// {10, 20, 30, 40, 50}

s.add(60);
s.add("ved");
console.log(s);
// 0: 10
// 1: 20
// 2: 30
// 3: 40
// 4: 50
// 5: 60
// 6: "ved"


//aaray chi length aapan arr.length as kadhu skto pn 
//set chi length aapan s.length as kadhu shkt nhi

//set chi length
length=0;
for(let element of s)
{
    length++;
}
console.log(length);//7  




