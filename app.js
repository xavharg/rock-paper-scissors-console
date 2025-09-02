function getComputerChoice() {
    const choice = Math.random();
    return (choice > 2/3) ? "scissors" : (choice > 1/3) ? "rock" : "paper";
};

function getHumanChoice() {
    return prompt("What is your choice: ");
};

function getNumericChoice(choice) {
    return (choice === "rock") ? 0 : (choice === 'paper') ? 1 : 2
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        const numericHumanChoice = getNumericChoice(humanChoice)
        const numericComputerChoice = getNumericChoice(computerChoice)
        let score = (((numericHumanChoice - numericComputerChoice) % 3) + 3) % 3;
        switch (score) {
            case 0:
                console.log(`It's a draw, you both picked ${computerChoice}.`);
                break;
            case 1:
                console.log(`You win, ${humanChoice} beats ${computerChoice}!`);
                humanScore++;
                break;
            case 2:
                console.log(`You lose, ${computerChoice} beats ${humanChoice}!`);
                computerScore++;
                break;
        };
        return;
    }

    let numberOfGames = 0;
    while (numberOfGames < 5) {
        playRound(getHumanChoice(), getComputerChoice())
        numberOfGames++;
    }

    const score = humanScore - computerScore;
    if (score == 0) {
        console.log("Game over, it's a draw.");
    }
    else if (score > 0) {
        console.log("Game over, you win!");
    }
    else {
        console.log("Game over, you lose!");
    };
    console.log("Call playGame() to play again.")
}
playGame();