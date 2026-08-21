

 //function1 --> playerName , parameter --> name, datatype --> string , retutntype --> void

function playerName(name : string, score : number) : void  
{
    console.log(name);
    console.log(score);
}

playerName("Dravid", 457);   //functionname(string parameter)

//function2 --> playerPlay, parameter --> game, datatype --> functionm , returntype --> void

function playerPlay(game : (n : string , s : number ) => void) : void
{
    game("Cricket", 1122);
}

playerPlay(playerName)  //functionname(function parameter)





