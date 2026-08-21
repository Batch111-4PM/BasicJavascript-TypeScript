

interface wife 
{
    wname : string,
    wage : number,
    wcity : string
}

interface husband 
{
    hname : string,
    hage : number,
    hcity : string
}

let W : wife = 
{
    wname : "Juliet",
    wage : 32,
    wcity : "US"
}

let H : husband =
{
    hname : "Romeo",
    hage : 34,
    hcity : "UK"
}

let WH = {...H, ...W ,...H,...W  }

console.log(WH);

