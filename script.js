//ROCK PAPER SCISSORS

const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {

  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let results = "";

  if (playerChoice === computerChoice) {
    results = "It's a tie!";
  } else {
    switch (playerChoice) {
      case "rock":
        results = computerChoice === "scissors" ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "paper":
        results = computerChoice === "rock" ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "scissors":
        results = computerChoice === "paper" ? "YOU WIN!" : "YOU LOSE!";
        break;
    }
  }

   playerDisplay.textContent = `PLAYER: ${playerChoice}`;
   computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
   resultDisplay.textContent = results;

   resultDisplay.classList.remove("greenText", "redText");

switch(results){
    case "YOU WIN!":
        resultDisplay.classList.add("greenText");
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        break;
    case "YOU LOSE!":
        resultDisplay.classList.add("redText");
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        break;
}

}