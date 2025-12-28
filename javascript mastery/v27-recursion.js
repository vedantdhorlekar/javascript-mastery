//loop chya eivaji hyala use karu shkto
//1 to 10
function printNumbersRecursively(num){
    if(num<=10){
        console.log(num);
        printNumbersRecursively(num+1);
        
    }
}

printNumbersRecursively(1)






console.log("");
//factorial
function fact(n)
{
    if(n==0){
        return 1;
    }
    else{
        return n*fact(n-1);
    }
}
console.log(fact(5));
