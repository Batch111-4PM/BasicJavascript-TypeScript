
function adding() : string  
{
    let a : number = 76;
    let b : number = 94;
    let c : string = "Raining";
    console.log("The Sum of A and B is : " +(a+b))
    return a+c+b;
   // return b;  //Unreachable code detected

}

console.log(adding());   //first --> calling the function, second --> printing the return value

