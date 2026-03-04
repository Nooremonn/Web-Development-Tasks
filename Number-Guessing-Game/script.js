let level = 1;
let maxAttempts = 3;
let attempts = 0;

let maxRange = 10;
let randomNumber = generateNumber();

// Set initial level text
updateLevelDisplay();

function generateNumber() {
    return Math.floor(Math.random() * maxRange) + 1;
}

function checkGuess() {
    let userGuess = document.getElementById("guessInput").value;
    let message = document.getElementById("message");
    let attemptsText = document.getElementById("attempts");

    if (userGuess === "") {
        message.textContent = "Please enter a number!";
        message.style.color = "black";
        return;
    }

    userGuess = Number(userGuess);

    if (userGuess < 1 || userGuess > maxRange) {
        message.textContent = "⚠ Enter number between 1 and " + maxRange;
        message.style.color = "orange";
        return;
    }

    attempts++;

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct! Level " + (level + 1) + " Unlocked!";
        message.style.color = "green";
        levelUp();
        return;
    } 
    else if (userGuess > randomNumber) {
        message.textContent = "Too High!";
        message.style.color = "red";
    } 
    else {
        message.textContent = "Too Low!";
        message.style.color = "red";
    }

    attemptsText.textContent = "Attempts: " + attempts + " / " + maxAttempts;

    if (attempts === maxAttempts) {
        message.textContent = "💀 Game Over! Number was " + randomNumber;
        message.style.color = "black";
        disableGame();
    }
}

function levelUp() {
    level++;

    if (level === 2) {
        maxRange = 25;
    } else if (level === 3) {
        maxRange = 50;
    } else {
        maxRange += 50;
    }

    resetRound();
    updateLevelDisplay();
}

function updateLevelDisplay() {
    document.getElementById("level").textContent = "Level: " + level;

    // Change paragraph text dynamically
    document.querySelector(".container p").textContent =
        "Guess a number between 1 and " + maxRange;
}

function resetRound() {
    attempts = 0;
    randomNumber = generateNumber();
    document.getElementById("guessInput").value = "";
    document.getElementById("attempts").textContent = "";
}

function disableGame() {
    document.getElementById("guessInput").disabled = true;
}

function resetGame() {
    level = 1;
    attempts = 0;
    maxRange = 10;
    randomNumber = generateNumber();

    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;

    updateLevelDisplay();
}