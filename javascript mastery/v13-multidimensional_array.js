let mulArr=[
    ["vee",15],
    ["ved",13],
    ["vedant",16],
    ["veer",19],
]

console.log(mulArr);
// (4) [Array(2), Array(2), Array(2), Array(2)]
// 0: (2) ['vee', 15]
// 1: (2) ['ved', 13]
// 2: (2) ['vedant', 16]
// 3: (2) ['veer', 19]
// length: 4

console.log(mulArr[1]);// ['ved', 13]

console.log(mulArr[1][1]);//13

for(let i=0;i<mulArr.length;i++)
    for(let j=0;j<mulArr[i].length;j++)
        console.log(mulArr[i][j]);
//purn array print honar//method 1

for(let arr of mulArr)
    for(i of arr)
        console.log(i)
//method 2

mulArr.forEach(data=> {
    data.forEach(val=>{
        console.log(val);
    })
})
//method 3
