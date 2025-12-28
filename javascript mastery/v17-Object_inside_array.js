let arr=[
    {user:1, name:"ved"},
    {user:2, name:"vedant"},
    {user:3, name:"vedika"}
]

//print
for(let i in arr)
{
    console.log(arr[i]);
    
}

//print
for(let i of arr)
{
    console.log(i);
    
}




let[item1,item2]=arr
console.log(item1);//{user: 1, name: 'ved'}
console.log(item2);