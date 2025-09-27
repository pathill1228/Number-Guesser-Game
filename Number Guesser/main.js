
attemptDisplay = document.getElementById('attemptDisplay');
responseToGuess = document.getElementById('responseToGuess');
guess = document.getElementById('guess');
resetButton = document.getElementById('reset');
guessButton = document.getElementById('makeGuess');
backButton = document.getElementById('back');



class Game {
    randNum = Math.floor(Math.random() * 100) + 1;
    totalAttempts = 10;
    attempt = 1;
}

const game = new Game();
console.log(game);
attemptDisplay.textContent = `Guess ${game.attempt} of ${game.totalAttempts}`;


function testGuess() {
    console.log(guess.value);
    if (guess.value > game.randNum) {
        responseToGuess.textContent = `${guess.value} is greater than the number`;
        game.attempt++;
        attemptDisplay.textContent = `Guess ${game.attempt} of ${game.totalAttempts}`;
    }
    else if (guess.value < game.randNum) {
        responseToGuess.textContent = `${guess.value} is smaller than the number`;
        game.attempt++;
        attemptDisplay.textContent = `Guess ${game.attempt} of ${game.totalAttempts}`;
    }
    else if (guess.value == game.randNum) {
        attemptDisplay.textContent = `Correct! You Win!`;
        resetButton.style.display = 'block';
        backButton.style.display = 'block';
        guess.style.display = 'none';
        responseToGuess.style.display = 'none';
        guessButton.style.display = 'none';
    }
    if (game.attempt > game.totalAttempts) {
        attemptDisplay.textContent = `You lost`;
        responseToGuess.textContent = `The number was ${game.randNum}`;
        resetButton.style.display = 'block';
        backButton.style.display = 'block';
        guess.style.display = 'none';
        guessButton.style.display = 'none';
    }
}

function reset() {
    guess.style.display = 'block';
    responseToGuess.style.display = 'block';
    resetButton.style.display = 'none';
    guessButton.style.display = 'block';
    game.randNum = Math.floor(Math.random() * 100) + 1;
    game.attempt = 1;
    attemptDisplay.textContent = `Guess ${game.attempt} of ${game.totalAttempts}`;
    responseToGuess.textContent = '';
}