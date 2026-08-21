

const mycar = "Ertiga"

console.log(mycar)

//mycar = "Hyundai";  //reassign  --> TypeError: Assignment to constant variable.

//const mycar = "BMW"  //redeclare  --> SyntaxError: Identifier 'mycar' has already been declared

{
    console.log(mycar)  //outside of block --> inside of a block
    const city = "Vizag";
    console.log(city) //inside of a block --> inside of a block
}

//console.log(city);  //inside of a block --> outside of a block  --> ReferenceError: city is not defined