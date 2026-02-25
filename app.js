let userScore = 0;
let compScore = 0;
const winningScore = 5;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.getElementById("reset");

const historyContainer = document.createElement("div");
historyContainer.id = "history";
document.querySelector(".game-container").appendChild(historyContainer);

let matchHistory = [];

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * 3)];
};


const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again.";
    msg.style.backgroundColor = "#081b31";
};


const disableChoices = () => {
    choices.forEach(choice => {
        choice.style.pointerEvents = "none";
        choice.style.opacity = "0.6";
    });
};


const enableChoices = () => {
    choices.forEach(choice => {
        choice.style.pointerEvents = "auto";
        choice.style.opacity = "1";
    });
};


const updateHistory = (userChoice, compChoice, resultType) => {

    matchHistory.unshift({
        userChoice,
        compChoice,
        resultType
    });

    if (matchHistory.length > 5) {
        matchHistory.pop();
    }

    historyContainer.innerHTML = `
        <div class="history-box">
            <h4>Last 5 Results</h4>
            ${matchHistory.map(item => `
                <div class="history-item ${item.resultType}">
                    You: ${item.userChoice} | Comp: ${item.compChoice}
                </div>
            `).join("")}
        </div>
    `;
};


const showWinner = (userWin, userChoice, compChoice) => {

    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

        updateHistory(userChoice, compChoice, "win");

    } else {
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = `You lost! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";

        updateHistory(userChoice, compChoice, "loss");
    }


    if (userScore === winningScore) {
        msg.innerText = " You Won The Match!";
        msg.style.backgroundColor = "#2ecc71";
        disableChoices();
    }

    if (compScore === winningScore) {
        msg.innerText = " Computer Won The Match! ";
        msg.style.backgroundColor = "#e74c3c";
        disableChoices();
    }
};


const playGame = (userChoice) => {

    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
        updateHistory(userChoice, compChoice, "draw");
    } else {

        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};


resetBtn.addEventListener("click", () => {

    userScore = 0;
    compScore = 0;
    matchHistory = [];

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    msg.innerText = "Game Reset. Play Again!";
    msg.style.backgroundColor = "#081b31";

    historyContainer.innerHTML = "";
    enableChoices();
});

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});