let min, max, attempts;
let running = false;
let num;

document.getElementById("startBtn").onclick = function () {
    min = Number(document.getElementById("min").value);
    max = Number(document.getElementById("max").value);
    attempts = Number(document.getElementById("attempts").value);

    num = Math.floor(Math.random() * (max - min + 1) + min);
    running = true;
    document.querySelector(".output").textContent = `Game started! Guess a number between ${min} and ${max}.`;
};

document.getElementById("guessBtn").onclick = function () {
    if (!running) return;

    let guess = Number(document.getElementById("guessInput").value);
    let output;
    
    if (isNaN(guess)) {
        output = "Please enter a valid number!";
    } else if (guess === num) {
        output = `:) CONGRATS! You guessed the number (${num}) correctly!`;
        running = false;
    } else if (guess > num) {
        attempts--;
        output = `TOO HIGH! ${attempts} attempts left.`;
    } else {
        attempts--;
        output = `TOO LOW! ${attempts} attempts left.`;
    }

    if (attempts <= 0 && running) {
        output = `:'( Game over! The number was ${num}.`;
        running = false;
    }

    document.querySelector(".output").textContent = output;
};