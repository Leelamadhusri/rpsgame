let score = 0;
let choices = ["rock", "paper", "scissors"];

function playGame(userChoice) {

    let computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("computer").innerText =
        "Computer chose: " + computerChoice;

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw 🤝";
    }
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win 🎉";
        score++;
    }
    else {
        result = "You Lose 😢";
        score--;
    }

    document.getElementById("result").innerText = result;
    document.getElementById("score").innerText = "Score: " + score;
}
//document.getElementById("rock").onclick = function() { playGame("rock"); };
//document.getElementById("paper").onclick = function() { playGame("paper"); };
//document.getElementById("scissors").onclick = function() { playGame("scissors"); };
