
function personAge() : Promise<string>
{
    return new Promise((resolve, reject)=>
    {       let age : number = 11;
            if(age >= 18)
            {
                resolve("Person is eligible for driving test")
            }
            else
            {
                reject(new Error("Not eligible for driving test"))
            }
    })
}

async function agevalidate() : Promise<void>
{
    const testResult : string = await personAge();
    console.log(testResult)
}

agevalidate();  //calling async function


