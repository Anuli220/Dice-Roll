const diceFaces = ['\u2680', '\u2681', '\u2682', '\u2683', '\u2684', '\u2685', '\u2686'];
let currentPlayer = 1;
let Player1Score = 0;
let Player2Score = 0;
const diceSound = document.getElementById("diceSound"); 
const winSound = document.getElementById("winSound"); 

function rollDice(){
    const dice1 = document.getElementById("dice1");
    const dice2 = document.getElementById("dice2");
    const result = document.getElementById("result");
    const rollBtn = document.getElementById("rollBtn");

    // lets disable the button during the roll

    rollBtn.disabled = true;

    // playing the dice sound

    diceSound.currentTime = 0;
    diceSound.play();

    // generate 2 random numbers between 0 and 5

    const roll1 = Math.floor(Math.random()*6);
    const roll2 = Math.floor(Math.random()*6);

    // adding animation

    dice1.classList.add("animate");
    dice2.classList.add("animate");

    // updating the dice faces after the animation completes

    setTimeout(()=>{
        // roll1 is giving us a random number between 0 and 5, for example, roll1 is giving us a value of 2, so the diceFaces[2] is assigning this to the content of the dice 1
        dice1.textContent = diceFaces[roll1];
        dice2.textContent = diceFaces[roll2];
        
        dice1.classList.remove("animate");
        dice2.classList.remove("animate");

        // Let's calculate the total score

        const total = roll1 + roll2 + 2;
        result.textContent = `player ${currentPlayer} rolled a ${total}`;

        // updating the scores

        if(currentPlayer === 1){
            Player1Score += total; //  Player1Score += total is the same as Player1score = Player1score + total
            document.getElementById("player1").textContent = Player1Score;
            currentPlayer = 2;
        }else{
            Player2Score += total;
            document.getElementById("player2").textContent = Player2Score;
            currentPlayer = 1;

            // Winning conditions

            const totalScore = 50;
            
            if(Player1Score >= totalScore){
                result.textContent = `Player 1 wins with ${Player1Score} points`;
                rollBtn.disabled = true;
                winSound.currentTime = 0;
                winSound.play();
            }else if(Player2Score >= totalScore){
                result.textContent = `Player 2 wins with ${Player2Score} points`;
                rollBtn.disabled = true;
                winSound.currentTime = 0;
                winSound.play();
            }else{
                   // renable button if nobody won
                   rollBtn.disabled = false;
                   rollBtn.textContent = `Player ${currentPlayer} roll`;
            }

            // we are playing the win sound if player 2 wins

            // winSound.currentTime = 0;
            // winSound.play();
        }
        // we are renabling the button

        rollBtn.disabled = false;
        rollBtn.textContent = `player ${currentPlayer} roll`;
    },1000);

}

// function resetGame

function resetGame(){
    document.getElementById("dice1").textContent = "🎲";
    document.getElementById("dice2").textContent = "🎲";
    document.getElementById("result").textContent = "";
    document.getElementById("rollBtn").textContent = "Player 1 roll";
    document.getElementById("rollBtn").disabled = false;

    Player1Score = 0;
    Player2Score = 0;
    currentPlayer = 1;

    document.getElementById("player1").textContent = "0";
    document.getElementById("player2").textContent = "0";
}

// initialise the button text

document.getElementById("rollBtn").textContent = "Player 1 roll";

