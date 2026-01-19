const dice = document.getElementById("dice");
const rollButton= document.getElementById("rollButton");
let roll= [1,2,3,4,5,6];
rollButton.addEventListener("click", function(){
 let rollCount=0;//

const animation = setInterval(() => {
    let randomIndex= Math.floor(Math.random()* roll.length);
    dice.textContent= roll[randomIndex];
    rollCount++;
    if (rollCount ===10){
        clearInterval(animation);
    }
}, 100);
}); //animation to trigger the rolling effect

function rollDice(){

}//function returns a random number between 1 and 6

if (rollDice() < 1|| rollDice() >6) {
    throw new Error("Roll is out of bounds");
} //error handling for out of bounds roll

function rollDice(){
    return Math.floor(Math.random()*6)+1;   
}
console.log("all test passed");//if code runs without error `