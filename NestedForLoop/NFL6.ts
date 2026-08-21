
let A : string = "";

for(let r : number = 1 ; r <= 3 ; r++)   //rows
{
    for(let c : number = 1 ; c <= 8 ; c++)  //columns
    {
       A += c; 
    }  
    A += "\n";   //moves to next line
}

 console.log(A);



