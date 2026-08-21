

function stdmarks(...marks : number[]) : number
{
    let tot : number = 0;
    for(let A of marks)
    {
            tot = tot + A   //0 + 12 --> 12 --> 12 + 89 --> 101 --> 101 + 32 
    }
   return tot;
  
}

console.log(stdmarks(12, 89, 32, 48, 39, 85))