//map
var map1= new Map([[1,"one"],
    ["fname", "ved"],
    ["whole no.s", [0,1,2,3,4,5,6,7,8]]])

console.log(map1);
// 0: {1 => "one"}
// 1: {"fname" => "ved"}
// 2: {"whole no.s" => Array(9)

console.log(map1.get("fname"));//ved


var map2=new Map()
map2.set("name", "vedant")
map2.set("roll no", 24)
console.log(map2);
// Map(2) {'name' => 'vedant', 'roll no' => 24}





var k= map1.keys();
for(var key of k)
{
    console.log(key);
    
}
// 1
//  fname
//  whole no.s