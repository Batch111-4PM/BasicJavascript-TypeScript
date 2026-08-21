
var  mycar = "Brezza"  //declaring the variable

console.log(mycar)    //brezza

mycar = 9988;    //reassign the variable

console.log(mycar)  //9988

var mycar = "Red and Black";   //redeclare the variable

console.log(mycar);  //red and black

{
    console.log(mycar);  //outside data --> inside of a block  --> Red and Black
    var city = "Hyderabad";
    console.log(city)    //inside block --> inside of a block  --> Hyderabad
}

console.log(city)   //inside of a block --> outside of a block  --> hyderabad

