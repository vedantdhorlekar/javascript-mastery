//constructor functions technically are regular functions.
// they are two conventions though:
// they are named with capital letter First 
// they should be executed only with "new" operator

function user(name)
{
    if(!new.target)
        return new user(name);

    this.name=name;
}
let person = user("ved");
console.log(person.name);

//ved