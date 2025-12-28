arr1=[" ved","vedant","dilip"];
arr2=arr1
arr1.push("deepali")

console.log(arr1)// [' ved', 'vedant', 'dilip', 'deepali']
console.log(arr2);// [' ved', 'vedant', 'dilip', 'deepali']
//apann tr deepali fkt arr1 madhech takala hot tri pn te arr2 madhe pn ala ha prblm ahe





//soln
let arr3=[" ved","vedant","dilip"];
let arr4=arr3.slice(0)
arr3.push("deepali")

console.log(arr3);//[' ved', 'vedant', 'dilip', 'deepali']
console.log(arr4);//[' ved', 'vedant', 'dilip']


//copy kartana add karychh asel tr
arr4=arr3.slice(0).concat("vaishu")
console.log(arr4);// [' ved', 'vedant', 'dilip', 'deepali', 'vaishu']





//sabse accha soln
arr5=[" ved","vedant","dilip"];
arr6=[...arr5];
arr5.push("deepali")

console.log(arr5);//[' ved', 'vedant', 'dilip', 'deepali']
console.log(arr6);//[' ved', 'vedant', 'dilip']

