var startScreen = document.getElementById("startScreen");
var gameScreen = document.getElementById("gameScreen");
var resultScreen = document.getElementById("resultScreen");
var startButton = document.getElementById("startButton");
var hitButton = document.getElementById("hitButton");
var playAgain = document.getElementById("playAgain");
var difficulty = document.getElementById("difficulty");
var ball = document.getElementById("ball");
var message = document.getElementById("message");

var runsNeeded = 12;
var ballsLeft = 6;
var wickets = 2;
var totalRuns = 0;
var ballPosition = 7;
var ballTimer;
var ballOver = false;
var settings = {
    easy: { speed: 0.75, target: 76, name: "Easy" },
    medium: { speed: 1.05, target: 79, name: "Medium" },
    hard: { speed: 1.35, target: 82, name: "Hard" }
};

function getBest() {
    return Number(localStorage.getItem("lastOverBest") || 0);
}

function showBest(element) {
    var best = getBest();
    element.textContent = best ? best + " runs" : "No score yet";
}

function startGame() {
    clearInterval(ballTimer);
    runsNeeded = 12;
    ballsLeft = 6;
    wickets = 2;
    totalRuns = 0;
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    document.getElementById("difficultyText").textContent = settings[difficulty.value].name;
    updateScore();
    message.textContent = "Get ready...";
    setTimeout(moveBall, 600);
}

function updateScore() {
    document.getElementById("runsNeeded").textContent = runsNeeded;
    document.getElementById("ballsLeft").textContent = ballsLeft;
    document.getElementById("wickets").textContent = wickets;
}

function moveBall() {
    ballPosition = 7;
    ballOver = false;
    ball.style.left = ballPosition + "%";
    message.textContent = "The ball is coming...";
    clearInterval(ballTimer);
    ballTimer = setInterval(function () {
        ballPosition += settings[difficulty.value].speed;
        ball.style.left = ballPosition + "%";
        if (ballPosition >= 94) {
            clearInterval(ballTimer);
            missBall();
        }
    }, 30);
}

function hitBall() {
    if (ballOver) return;
    ballOver = true;
    clearInterval(ballTimer);
    var target = settings[difficulty.value].target;
    var distance = Math.abs(ballPosition - target);
    var runs = 0;

    if (distance <= 5) {
        runs = 6;
        message.textContent = "Six! That is out of the stadium!";
    } else if (distance <= 15) {
        runs = ballPosition < target ? 4 : 1;
        message.textContent = runs === 4 ? "Four! Perfect timing!" : "Quick single!";
    } else if (distance <= 27) {
        runs = ballPosition < target ? 1 : 0;
        message.textContent = runs ? "You got one run." : "Too late. Dot ball!";
    } else {
        message.textContent = "Missed it!";
    }

    finishBall(runs);
}

function missBall() {
    if (ballOver) return;
    ballOver = true;
    message.textContent = "Missed it! Dot ball.";
    finishBall(0);
}

function finishBall(runs) {
    totalRuns += runs;
    runsNeeded -= runs;
    ballsLeft--;
    if (runs === 0) wickets--;
    if (runsNeeded <= 0 || ballsLeft === 0 || wickets === 0) {
        updateScore();
        setTimeout(showResult, 900);
    } else {
        updateScore();
        setTimeout(moveBall, 900);
    }
}

function showResult() {
    clearInterval(ballTimer);
    gameScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    var won = runsNeeded <= 0;
    var best = getBest();
    if (totalRuns > best) {
        localStorage.setItem("lastOverBest", totalRuns);
        best = totalRuns;
    }
    document.getElementById("resultLabel").textContent = won ? "MATCH WON" : "INNINGS OVER";
    document.getElementById("resultTitle").textContent = won ? "What a finish!" : "Good try!";
    document.getElementById("resultText").textContent = "You scored " + totalRuns + " runs from " + (6 - ballsLeft) + " balls.";
    document.getElementById("bestResult").textContent = best + " runs";
}

startButton.onclick = startGame;
hitButton.onclick = hitBall;
playAgain.onclick = function () {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    showBest(document.getElementById("bestStart"));
};

document.onkeydown = function (event) {
    if (event.code === "Space" && !gameScreen.classList.contains("hidden")) {
        event.preventDefault();
        hitBall();
    }
};

showBest(document.getElementById("bestStart"));