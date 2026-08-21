
function adding() : number  
{
    let a : number = 76;
    let b : number = 94;
    let c : string = "Raining";
    console.log("The Sum of A and B is : " +(a+b))
    return a-b;
   // return b;  //Unreachable code detected

}

const h : number = -2 + adding();

console.log("The Final H value is  " +h);   

