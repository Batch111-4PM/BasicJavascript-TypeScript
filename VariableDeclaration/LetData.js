let mycar = 'I20'

console.log(mycar)

mycar = 1234;   //reassign

console.log(mycar);

//let mycar = "Swift";  //redeclare   --> SyntaxError: Identifier 'mycar' has already been declared

{
    console.log(mycar)   //outside block ---> inside of a block
    let city = "Warangal";
    console.log(city)  //inside of a block --> inside of a block
}

//console.log(city)  //inside of a block --> outside of a block  --> ReferenceError: city is not defined