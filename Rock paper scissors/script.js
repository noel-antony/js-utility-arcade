const btns = document.getElementsByClassName("choice-btn");
const choices = ["rock", "paper", "scissors"];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");

const scoreDisplay = document.querySelectorAll(".score-board span");
    
let computerScore = 0;
let playerScore = 0;

for (let btn of btns) {
    btn.addEventListener("click", playGame);
}

function playGame(event) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    const playerChoice = event.target.id;

    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE!";
    }
    else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }
    resultDisplay.classList.remove("win-color", "lose-color", "tie-color");

    if (result === "YOU WIN!") {
        playerScore++;
        resultDisplay.classList.add("win-color");
    } else if (result === "YOU LOSE!") {
        computerScore++;
        resultDisplay.classList.add("lose-color");
    } else {
        resultDisplay.classList.add("tie-color");
    }

    scoreDisplay[0].textContent = playerScore;
    scoreDisplay[1].textContent = computerScore;

    playerDisplay.textContent = "PLAYER: " + playerChoice.toUpperCase();
    computerDisplay.textContent = "COMPUTER: " + computerChoice.toUpperCase();
    resultDisplay.textContent = result;
}

document.getElementById("resetBtn").addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    scoreDisplay[0].textContent = 0;
    scoreDisplay[1].textContent = 0;
    playerDisplay.textContent = "PLAYER: ---";
    computerDisplay.textContent = "COMPUTER: ---";
    resultDisplay.textContent = "CHOOSE YOUR MOVE!";
    resultDisplay.className = "result-text";
});