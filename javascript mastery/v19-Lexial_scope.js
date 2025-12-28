//lexical scope mhnje baherche baju madhe baghne 
//apan function asu tr baherchya function madhe baghnar var vaigre ahe ka
//pn apan ch baher ch function aslo tr aapan aat madhlya variable la access nhi karu shkat
function fun()
{
    var a=1;
    console.log("this is function: "+a);

    function fun2()
    {
        var a=2;
        console.log("this is function: "+a);
        
    }
    fun2();
}

fun();
//result
// this is function: 1
//  this is function: 2





//khalchya madhe error yenar
function fun3()
{
    
    console.log("this is function: "+a);

    function fun4()
    {
        var a=2;
        console.log("this is function: "+a);
        
    }
    fun4();
}

fun3();
//fun3 ch tyachya baherch lexical scope ahe toh aata madhe jaun(fun4)madhe jaun nhi bgahnar a la
//therefore error
//globally (sarvat baher a declare kel asta )tr error nhi ala asta