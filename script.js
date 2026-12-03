const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

const popup = document.getElementById("popup");
const popupEmoji = document.getElementById("popupEmoji");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const popupBtn = document.getElementById("popupBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

// Update the turn message

function updateStatus() {

    if (currentPlayer === "X") {
        statusText.textContent = "Player X's turn 🌸";
    } else {
        statusText.textContent = "Player O's turn 💜";
    }

}

// Check winner

function checkWinner() {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            return pattern;

        }

    }

    return null;

}

// Handle cell clicks

function handleCellClick(event) {

    const cell = event.target;
    const index = Number(cell.dataset.index);

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;

    cell.textContent = currentPlayer;

    cell.classList.add(
        currentPlayer === "X" ? "x" : "o"
    );

    const winningPattern = checkWinner();

    if (winningPattern) {

        gameActive = false;

        winningPattern.forEach(index => {
            cells[index].classList.add("winner");
        });

        if (currentPlayer === "X") {
            scoreX++;
            scoreXElement.textContent = scoreX;
        } else {
            scoreO++;
            scoreOElement.textContent = scoreO;
        }

        showPopup(
            "🎉",
            `Player ${currentPlayer} Wins!`,
            "Amazing! You are the champion! ♡"
        );

        statusText.textContent =
            `Player ${currentPlayer} won! 🏆`;

        return;
    }

    // Check draw

    if (board.every(cell => cell !== "")) {

        gameActive = false;

        showPopup(
            "🤝",
            "It's a Draw!",
            "Both players are equally amazing! 💗"
        );

        statusText.textContent = "It's a draw! 🌷";

        return;
    }

    // Switch player

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateStatus();

}

// Popup

function showPopup(emoji, title, message) {

    popupEmoji.textContent = emoji;
    popupTitle.textContent = title;
    popupMessage.textContent = message;

    popup.classList.add("show");

}

// Restart round

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;

    currentPlayer = "X";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    popup.classList.remove("show");

    updateStatus();

}

// Start a completely new game

function newGame() {

    scoreX = 0;
    scoreO = 0;

    scoreXElement.textContent = "0";
    scoreOElement.textContent = "0";

    restartGame();

}

// Event listeners

cells.forEach(cell => {

    cell.addEventListener("click", handleCellClick);

});

restartBtn.addEventListener("click", restartGame);

newGameBtn.addEventListener("click", newGame);

popupBtn.addEventListener("click", restartGame);

// Initial status

updateStatus();