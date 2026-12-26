/* 
  get choice for computer randomly
  get choice for player from prompt input
  compare from 2 choice, add the score for each, print the result for each round
  play 5 round for 1 game, keep track of the scores, compare the final score, print the winner for each game
*/
const choices = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
  const computerChoice = Math.floor(Math.random() * 3);
  return choices[computerChoice];
}

function getHumanChoice() {
  const humanChoice = Number(prompt("0. Rock, 1. Paper, 2. Scissors"));
  return choices[humanChoice];
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(computerChoice, humanChoice) {
    if (computerChoice === humanChoice) {
      return `It's a Tie, both choose ${computerChoice}`;
    } else if (
      (computerChoice === "Rock" && humanChoice === "Paper") ||
      (computerChoice === "Paper" && humanChoice === "Scissors") ||
      (computerChoice === "Scissors" && humanChoice === "Rock")
    ) {
      humanScore++;
      return `Human Win the Round! ${humanChoice} beats ${computerChoice}`;
    } else {
      computerScore++;
      return `Computer Win the Round! ${computerChoice} beats ${humanChoice}`;
    }
  }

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
playGame();
