/* 
  get choice for computer randomly
  get choice for player from prompt input
  compare from 2 choice, add the score for each, print the result for each round
  play 5 round for 1 game, keep track of the scores, compare the final score, print the winner for each game
*/
const choicesContainer = document.querySelector(".choices");
const choiceBtns = choicesContainer.querySelectorAll("button");
const resultContainer = document.querySelector(".result");
const humanScoreSpan = document.querySelector("#human-score-span");
const computerScoreSpan = document.querySelector("#computer-score-span");
const roundsLeft = document.querySelector("#rounds-left");
const resultText = document.querySelector(".result-text");
const resetBtn = document.querySelector("#reset-btn");

resetBtn.style.display = "none";

let humanScore = 0;
let computerScore = 0;
let totalRound = 5;

roundsLeft.textContent = totalRound;

const choices = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
  const computerChoice = Math.floor(Math.random() * 3);
  return choices[computerChoice];
}

function playRound(humanChoice) {
  totalRound--;
  const computerChoice = getComputerChoice();

  if (computerChoice === humanChoice) {
    return `It's a Tie, both choose ${computerChoice}`;
  } else if (
    (computerChoice === "Rock" && humanChoice === "Paper") ||
    (computerChoice === "Paper" && humanChoice === "Scissors") ||
    (computerChoice === "Scissors" && humanChoice === "Rock")
  ) {
    humanScore++;
    return `Human Wins the Round! ${humanChoice} beats ${computerChoice}`;
  } else {
    computerScore++;
    return `Computer Wins the Round! ${computerChoice} beats ${humanChoice}`;
  }
}

function displayResult(result) {
  humanScoreSpan.textContent = humanScore;
  computerScoreSpan.textContent = computerScore;
  roundsLeft.textContent = totalRound;
  resultText.textContent = result;

  if (!totalRound) {
    choiceBtns.forEach((button) => {
      button.disabled = true;
    });
    setTimeout(() => {
      resultText.textContent =
        humanScore === computerScore
          ? `It's a Tie! Both scored ${humanScore}.`
          : humanScore > computerScore
            ? `Human wins the game!`
            : `Computer wins the game!`;
      resultText.textContent += " Want to play the game again?";
      resetBtn.style.display = "block";
    }, 1000);
  }
}

function resetGame(e) {
  e.preventDefault();

  humanScore = 0;
  computerScore = 0;
  totalRound = 5;

  humanScoreSpan.textContent = humanScore;
  computerScoreSpan.textContent = computerScore;
  roundsLeft.textContent = totalRound;

  choiceBtns.forEach((button) => {
    button.disabled = false;
  });

  resultText.textContent = "";

  resetBtn.style.display = "none";
}

choiceBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const playerSelection = e.target.dataset.choice;
    const result = playRound(playerSelection);
    displayResult(result);
  });
});

resetBtn.addEventListener("click", resetGame);
/*
function playGame() {
  for (let index = 0; index < 5; index++) {
    const roundResult = playRound(getComputerChoice(), getHumanChoice());
    console.log(roundResult);
    console.log("Computer Score: " + computerScore);
    console.log("Human Score: " + humanScore);
  }

  if (humanScore === computerScore) {
    console.log("It's a Tie, both scored " + computerScore);
  } else if (humanScore > computerScore) {
    console.log("Human Win the Game");
  } else {
    console.log("Computer Win the Game");
  }

  const resetGame = Number(prompt("Reset the Game? 0. No, 1. Yes"));

  if (resetGame) {
    humanScore = 0;
    computerScore = 0;
    playGame();
  } else {
    console.log("Game finish0");
  }
}

*/
